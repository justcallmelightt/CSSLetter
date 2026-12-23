-- CSSLetter 짧은 링크: 브라우저에서 암호화한 편지만 보관한다.
-- 복호화 키는 링크의 # 뒤에만 있고 서버로 전송되지 않는다.
-- Tile과 같은 Supabase 프로젝트를 쓰므로 전용 스키마에 두고 전체 용량을 제한한다.
begin;

create schema if not exists cssletter_private;
revoke all on schema cssletter_private from public, anon, authenticated;

create table if not exists cssletter_private.letters (
  id text primary key check (id ~ '^[A-Za-z0-9_-]{16}$'),
  payload text not null check (payload ~ '^[A-Za-z0-9_-]+$' and length(payload) between 40 and 33000),
  payload_bytes integer not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index if not exists letters_expires_at_idx on cssletter_private.letters (expires_at);

create table if not exists cssletter_private.write_limits (
  bucket text not null,
  window_start timestamptz not null,
  hits integer not null default 1,
  primary key (bucket, window_start)
);
create index if not exists write_limits_window_start_idx on cssletter_private.write_limits (window_start);

create table if not exists cssletter_private.settings (
  singleton boolean primary key default true check (singleton),
  rate_salt text not null
);
insert into cssletter_private.settings (rate_salt)
values (gen_random_uuid()::text || gen_random_uuid()::text)
on conflict do nothing;

alter table cssletter_private.letters enable row level security;
alter table cssletter_private.write_limits enable row level security;
alter table cssletter_private.settings enable row level security;
revoke all on all tables in schema cssletter_private from public, anon, authenticated;

create or replace function public.cssletter_store_letter(
  p_id text,
  p_payload text,
  p_unlock_at timestamptz default null
) returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_client text;
  v_hits integer;
  v_expires_at timestamptz;
begin
  if p_id is null or p_id !~ '^[A-Za-z0-9_-]{16}$'
    or p_payload is null
    or length(p_payload) not between 40 and 33000
    or p_payload !~ '^[A-Za-z0-9_-]+$'
    or p_unlock_at > now() + interval '370 days'
  then
    return jsonb_build_object('status', 'invalid');
  end if;

  delete from cssletter_private.write_limits where window_start < now() - interval '2 days';
  delete from cssletter_private.letters where expires_at <= now();

  -- 주소는 저장하지 않고, 날마다 바뀌는 단방향 해시만 호출 제한에 쓴다.
  select encode(sha256(convert_to(
    s.rate_salt || current_date::text || coalesce(
      nullif(current_setting('request.headers', true), '')::json ->> 'cf-connecting-ip',
      'unknown'
    ), 'UTF8')), 'hex')
  into v_client
  from cssletter_private.settings s;

  insert into cssletter_private.write_limits as w (bucket, window_start)
  values ('client:' || v_client, date_bin(interval '10 minutes', now(), timestamptz '2000-01-01'))
  on conflict (bucket, window_start) do update set hits = w.hits + 1
  returning hits into v_hits;
  if v_hits > 20 then
    return jsonb_build_object('status', 'rate_limited');
  end if;

  insert into cssletter_private.write_limits as w (bucket, window_start)
  values ('global', date_trunc('day', now()))
  on conflict (bucket, window_start) do update set hits = w.hits + 1
  returning hits into v_hits;
  if v_hits > 1000 then
    return jsonb_build_object('status', 'rate_limited');
  end if;

  -- 무료 용량을 Tile과 나눠 쓰므로 편지는 모두 합쳐 100MB까지만 보관한다.
  if (select coalesce(sum(payload_bytes), 0) from cssletter_private.letters)
    + length(p_payload) > 100 * 1024 * 1024
  then
    return jsonb_build_object('status', 'full');
  end if;

  v_expires_at := greatest(now(), coalesce(p_unlock_at, now())) + interval '90 days';
  insert into cssletter_private.letters (id, payload, payload_bytes, expires_at)
  values (p_id, p_payload, length(p_payload), v_expires_at)
  on conflict (id) do nothing;
  if not found then
    return jsonb_build_object('status', 'exists');
  end if;

  return jsonb_build_object('status', 'ok', 'expiresAt', v_expires_at);
end;
$$;

create or replace function public.cssletter_read_letter(p_id text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select payload from cssletter_private.letters where id = p_id and expires_at > now();
$$;

revoke all on function public.cssletter_store_letter(text, text, timestamptz) from public;
revoke all on function public.cssletter_read_letter(text) from public;
grant execute on function public.cssletter_store_letter(text, text, timestamptz) to anon, authenticated;
grant execute on function public.cssletter_read_letter(text) to anon, authenticated;

comment on table cssletter_private.letters is
  'Client-side encrypted CSSLetter payloads. Decryption keys never reach the server.';

commit;

notify pgrst, 'reload schema';
