(() => {
  "use strict";

  const english = new URLSearchParams(location.search).get("lang") === "en";
  const messages = {
    "CSSLetter — 마음을 디자인하는 편지": "CSSLetter — Letters with heart",
    "마음을 고르고, 편지지를 만들고, 링크로 전하는 온라인 편지 스튜디오 CSSLetter": "Choose a feeling, design your letter, and share it with CSSLetter.",
    "나만의 편지지에 마음을 쓰고, 읽기 링크로 전해보세요.": "Write on your own letter paper and share a link to read it.",
    "CSSLetter 홈": "CSSLetter home",
    "편지 작성 단계": "Letter writing steps",
    "편지 쓰기": "Write",
    "링크 만들기": "Create link",
    "마음 전하기": "Share",
    "도구": "Tools",
    "사용법 익히기": "Take a tour",
    "편지 작성 흐름을 다시 둘러봐요": "Explore how to write and share a letter",
    "로그인": "Sign in",
    "내 계정": "My account",
    "읽기 링크 만들기": "Create reading link",
    "편지 설정": "Letter settings",
    "어떤 마음으로": "What would you",
    "전하고 싶나요?": "like to say?",
    "편지지를 고르고, 나다운 분위기로 다듬어보세요.": "Choose your paper and make it feel like you.",
    "편지지 설정 방식": "Letter paper settings",
    "편지지 고르기": "Choose paper",
    "직접 스타일링": "Customize",
    "편지지 선택": "Choose letter paper",
    "가": "Aa",
    "소프트 크림": "Soft Cream",
    "따뜻하고 담백한 마음": "Warm and understated",
    "블루 레터": "Blue Letter",
    "맑고 차분한 진심": "Clear and calm",
    "미드나잇": "Midnight",
    "조용한 밤의 고백": "A quiet confession",
    "도트 노트": "Dot Note",
    "가볍고 솔직한 안부": "A simple, honest hello",
    "블룸 가든": "Bloom Garden",
    "꽃잎처럼 포근한 마음": "Soft as petals",
    "특별 편지지 · 꽃잎 효과": "Special paper · Petal effect",
    "슈가 팝": "Sugar Pop",
    "몽글몽글 귀여운 진심": "Sweet and playful",
    "특별 편지지 · 팝 효과": "Special paper · Pop effect",
    "나의 편지지": "My papers",
    "저장한 편지지": "Saved papers",
    "종이 색상": "Paper color",
    "글자 색상": "Text color",
    "포인트 색상": "Accent color",
    "글자 무게": "Font style",
    "글자 크기": "Text size",
    "줄 간격": "Line spacing",
    "지금 스타일을 편지지로 저장": "Save this paper style",
    "이 브라우저의 ‘나의 편지지’에 보관돼요.": "Saved to My papers in this browser.",
    "편지지 이름": "Paper name",
    "예: 새벽의 파란 편지": "e.g. Blue at dawn",
    "저장": "Save",
    "작성 내용은 서버가 아닌 이 브라우저에만 저장돼요.": "Your draft stays in this browser, not on a server.",
    "편지 작성 영역": "Letter editor",
    "나의 편지": "My letter",
    "저장됨": "Saved",
    "내용 지우기": "Clear letter",
    "미리보기": "Preview",
    "받는 사람의 이름": "Recipient's name",
    "편지의 제목을 적어주세요": "Give your letter a title",
    "천천히, 전하고 싶었던 마음을 적어보세요.\n\n사소한 안부도, 오래 품었던 이야기라도 좋아요.": "Take your time and write what you want to say.\n\nA simple hello or a story you've held onto—anything is welcome.",
    "보내는 사람": "Your name",
    "당신에게 도착한 편지": "A letter for you",
    "당신": "You",
    "아직 열리지 않은": "An unopened",
    "편지가 도착했어요.": "letter has arrived.",
    "일": "d",
    "편지가 열리기까지 남은 시간": "Time until the letter opens",
    "열리면 알려주세요": "Notify me when it opens",
    "누군가": "Someone",
    "이 페이지를 열어 둔 동안 알림을 받을 수 있어요.": "Keep this page open to receive a notification.",
    "마음을 담은": "A heartfelt",
    "편지 열어보기": "Open letter",
    "나도 편지 쓰기": "Write your own letter",
    "닫기": "Close",
    "받는 사람은 이렇게 읽어요.": "Here's how your letter will look.",
    "언제 열 수 있게 보낼까요?": "When should it open?",
    "마지막으로 편지가 열리는 순간을 정해주세요.": "Choose when your letter can be opened.",
    "편지 공개 방식과 받는 사람": "Delivery option and recipient",
    "지금 바로": "Right away",
    "링크를 받으면 바로 열어요": "Open as soon as they get the link",
    "날짜 정하기": "Choose a date",
    "정한 순간까지 카운트다운해요": "Count down to the chosen time",
    "미래의 나에게": "To my future self",
    "나에게 편지 보내기": "Send a letter to yourself",
    "편지가 열리는 날짜와 시간": "Opening date and time",
    "빠른 공개 날짜 선택": "Quick date choices",
    "1개월 뒤": "In 1 month",
    "6개월 뒤": "In 6 months",
    "1년 뒤": "In 1 year",
    "위에서 날짜와 시간을 직접 선택할 수도 있어요. 지정한 시각 전까지 받는 화면에서 내용을 숨기지만, 링크를 가진 사람이 기술적으로 미리 볼 수는 있어요.": "You can also choose an exact date and time above. The letter stays hidden on the reading page until then, but someone with the link could technically read it early.",
    "읽기 링크가": "Your reading link",
    "만들어졌어요.": "is ready.",
    "받는 사람": "Recipient",
    "에게 아래 링크를 보내면, 편지를 예쁘게 열어볼 수 있어요.": " can open your letter with the link below.",
    "나중에 열기": "Open later",
    "링크를 받는 즉시 열 수 있어요.": "Can be opened as soon as the link is received.",
    "나중에 열기 사용": "Enable open later",
    "복사": "Copy",
    "편지 내용은 링크 안에 저장돼요. 비밀번호나 민감한 개인정보는 적지 마세요.": "The letter is stored in the link. Don't include passwords or sensitive personal information.",
    "공유하기": "Share",
    "받는 화면 확인": "View reading page",
    "편지 더 다듬기": "Keep editing",
    "그날 잊지 않도록 알림 받기": "Get a reminder for that day",
    "캘린더 일정 파일에 편지 링크가 포함돼요.": "The calendar event will include your letter link.",
    "일정 파일 받기": "Download calendar event",
    "캘린더 앱에 추가하면 브라우저를 닫아도 알림을 받을 수 있어요. 캘린더 알림 설정에 따라 전달되며, 일정에는 편지 링크가 저장됩니다.": "Add this event to your calendar to get a reminder even after closing your browser. Delivery depends on your calendar settings; the event stores the letter link.",
    "특별 편지지": "Special paper",
    "배경 효과가 함께 적용돼요.": "A background effect comes with this paper.",
    "특별 편지지 안내 닫기": "Dismiss special paper notice",
    "자동 재생": "Auto play",
    "자세히 알아보기": "Learn more",
    "간단히 보기": "Show less",
    "사용법 안내": "Tour controls",
    "건너뛰기": "Skip",
    "이전": "Previous",
    "일시정지": "Pause",
    "다음": "Next",
    "CSSLetter 시작하기": "Start CSSLetter",
    "눌러서 마음을 전해보세요": "Tap to send something heartfelt",
    "계정 창 닫기": "Close account dialog",
    "하나의 계정으로.": "One account for it all.",
    "Tile에서 사용하던 계정으로 CSSLetter를 이어서 사용하세요.": "Continue with CSSLetter using your Tile account.",
    "이메일": "Email",
    "비밀번호": "Password",
    "으로 로그인": " Sign in with",
    "Google로 시작하기": "Continue with Google",
    "Google 계정으로 Lightframe. 계정을 만들거나 로그인합니다.": "Create or sign in to a Lightframe. account with Google.",
    "이 기기에서 로그아웃": "Sign out on this device",
    "로그인해도 편지와 편지지는 이 브라우저에만 저장됩니다. 계정으로 자동 업로드하지 않습니다.": "Even when signed in, letters and paper styles stay in this browser. They are not uploaded to your account.",
    "저장한 커스텀 편지지": "Saved custom paper",
    "편지지 이름을 적어주세요.": "Name your paper first.",
    "이 브라우저에 편지지를 저장할 수 없어요.": "This browser couldn't save your paper.",
    "저장 중…": "Saving…",
    "저장할 수 없음": "Couldn't save",
    "편지를 열면 꽃잎이 흐르는 배경 효과가 함께 보여요.": "When the letter opens, petals drift across the background.",
    "몽글몽글한 컬러 팝 배경 효과가 함께 보여요.": "A playful pop of color appears behind the open letter.",
    "받는 사람의 이름을 적어주세요.": "Add the recipient's name.",
    "전하고 싶은 마음을 조금만 적어주세요.": "Write a little of what you want to say.",
    "보내는 사람의 이름을 적어주세요.": "Add your name.",
    "편지 링크를 만들 수 없어요. 내용을 조금 줄여주세요.": "The letter is too long for a share link. Please shorten it.",
    "먼저 미래에 열리는 편지 링크를 만들어주세요.": "Create a letter link with a future opening date first.",
    "오늘의 내가 남긴 편지가 열리는 날이에요. 링크를 열어 편지를 확인해보세요.": "A letter from your past self opens today. Follow the link to read it.",
    "캘린더 알림 파일을 받았어요. 일정 앱에 추가해 주세요.": "Calendar event downloaded. Add it to your calendar.",
    "현재보다 뒤의 공개 시각을 선택해 주세요.": "Choose a future opening time.",
    "지금 바로 열리는 링크로 바꿨어요.": "This link can now be opened right away.",
    "나중에 열리는 링크로 바꿨어요.": "This link will open later.",
    "편지가 열리는 날짜를 바꿨어요.": "Opening date updated.",
    "마음을 담은 편지": "A heartfelt letter",
    "아직 편지 내용이 없어요.": "This letter is still empty.",
    "이제 편지를 열어볼 수 있어요.": "Your letter is ready to open.",
    "CSSLetter · 편지가 열렸어요": "CSSLetter · Your letter is ready",
    "이 브라우저에서는 알림을 지원하지 않아요. 페이지의 카운터는 계속 작동해요.": "This browser doesn't support notifications. The countdown will keep running.",
    "알림을 준비했어요": "Notification is on",
    "이 페이지를 열어 둔 동안 편지가 열리면 알려드릴게요.": "We'll notify you when it opens while this page stays open.",
    "알림이 허용되지 않았어요. 카운터가 끝나면 화면에서 바로 알려드려요.": "Notifications weren't allowed. The page will still update when the countdown ends.",
    "알림을 켤 수 없어요. 카운터가 끝나면 화면에서 바로 알려드려요.": "Notifications aren't available. The page will still update when the countdown ends.",
    "편지지 목록을 변경할 수 없어요.": "Couldn't update your saved papers.",
    "편지지를 삭제했어요.": "Paper deleted.",
    "이미 깨끗한 편지예요.": "Your letter is already empty.",
    "작성한 편지 내용을 모두 지울까요?": "Clear everything you've written?",
    "새 편지를 준비했어요.": "A fresh letter is ready.",
    "복사됨": "Copied",
    "읽기 링크를 복사했어요.": "Reading link copied.",
    "공유 링크를 복사했어요.": "Share link copied.",
    "안전한 CSSLetter 링크가 아니에요.": "This isn't a valid CSSLetter link.",
    "편지 링크가 올바르지 않아요. 새 편지를 작성해 주세요.": "That letter link isn't valid. Please write a new letter.",
    "편지를 가져오고 있어요.": "Getting your letter.",
    "잠시만 기다려 주세요.": "Just a moment.",
    "편지를 불러오지 못했어요.": "Couldn't load the letter.",
    "인터넷 연결을 확인하고 다시 시도해 주세요.": "Check your internet connection and try again.",
    "편지를 찾을 수 없어요.": "Letter not found.",
    "보관 기간이 지났거나 링크가 잘못됐어요.": "It may have expired, or the link may be wrong.",
    "편지를 열 수 없어요.": "This letter can't be opened.",
    "링크가 중간에 잘렸을 수 있어요. 보낸 사람에게 다시 받아 주세요.": "The link may have been cut off. Ask the sender to share it again.",
    "다시 시도": "Try again",
    "새 편지 쓰기": "Write a new letter",
    "마음에 맞는 종이를 골라요.": "Choose the paper that fits your mood.",
    "편지지를 고르면 오른쪽 편지에 바로 반영됩니다. 직접 스타일링에서 색과 글자도 다듬을 수 있어요.": "Your choice appears on the letter right away. Use Customize to adjust colors and type.",
    "이제, 당신의 말을 담아요.": "Now, put it into words.",
    "받는 사람과 제목, 본문을 채워보세요. 작성 중인 편지는 이 브라우저에 자동 저장됩니다.": "Add a recipient, title, and message. Your draft saves automatically in this browser.",
    "전하기 전에 한 번 더.": "Take one more look before sharing.",
    "미리보기에서 받는 사람이 읽을 편지를 확인하세요.": "Preview the letter as your recipient will see it.",
    "하나의 링크로 전하세요.": "Share it with one link.",
    "읽기 링크 만들기로 완성한 편지를 공유하세요. 링크를 가진 사람은 누구나 읽을 수 있어요.": "Create a reading link to share your letter. Anyone with the link can read it.",
    "기본 편지지와 특별 편지지 중에서 고를 수 있어요. 직접 스타일링에서는 종이색, 글자색, 글자 크기와 줄 간격을 바꿀 수 있고, 마음에 드는 설정은 이 브라우저의 나의 편지지로 저장할 수 있어요.": "Choose standard or special paper. Customize paper and text colors, size, and line spacing. You can save a favorite style to My papers in this browser.",
    "받는 사람, 제목, 본문, 보내는 사람을 적어보세요. 초안은 이 브라우저에 자동 저장되므로 같은 기기와 브라우저에서 다시 이어 쓸 수 있어요. 브라우저 데이터를 지우면 초안도 사라질 수 있어요.": "Add the recipient, title, message, and sender. Your draft saves in this browser so you can continue on the same device. Clearing browser data may erase it.",
    "미리보기는 보내기 전에 편지의 모양과 내용을 점검하는 화면이에요. 이름과 제목, 본문을 다시 읽고 전달하고 싶은 마음이 맞는지 확인해 보세요.": "Preview lets you check the letter before sharing. Read the name, title, and message once more to make sure they say what you intend.",
    "링크를 만든 뒤 복사하거나 공유할 수 있어요. 편지는 암호화해 90일 동안 보관하고, 저장할 수 없을 때는 내용을 링크에 직접 담아요. 링크를 가진 사람은 누구나 읽을 수 있으므로 민감한 정보는 적지 마세요.": "Copy or share the link after creating it. Your letter is stored encrypted for 90 days; if it can't be stored, it is placed in the link instead. Anyone with the link can read it, so avoid sensitive information.",
    "계속 재생": "Resume",
    "요청이 많아요. 잠시 후 다시 시도해 주세요.": "Too many requests. Please try again shortly.",
    "로그인하지 못했어요. 이메일·비밀번호 또는 네트워크 연결을 확인해 주세요.": "Couldn't sign in. Check your email, password, or network connection.",
    "계정 연결 모듈을 불러오지 못했어요. 새로고침해 주세요.": "Couldn't load the account connection. Please refresh the page.",
    "연결 중…": "Connecting…",
    "Lightframe. 계정으로 로그인했어요.": "Signed in with your Lightframe. account.",
    "Google 로그인은 웹 주소로 접속한 뒤 이용해 주세요.": "Google sign-in is available when you open the website over HTTP or HTTPS.",
    "이 기기에서 로그아웃했어요. 작성 중인 편지는 유지됩니다.": "Signed out on this device. Your draft is still here."
  };

  const text = (source) => english ? (messages[source] ?? source) : source;
  const date = (value, options = { dateStyle: "long", timeStyle: "short" }) =>
    new Intl.DateTimeFormat(english ? "en-US" : "ko-KR", options).format(new Date(value));

  function translateStatic() {
    document.documentElement.lang = english ? "en" : "ko";
    if (!english) return;
    document.title = text(document.title);
    document.querySelectorAll("meta[content]").forEach((meta) => {
      const translated = text(meta.content);
      if (translated !== meta.content) meta.content = translated;
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const original = node.nodeValue;
      const trimmed = original.trim();
      const translated = text(trimmed);
      if (trimmed && translated !== trimmed) node.nodeValue = original.replace(trimmed, translated);
    }
    document.querySelectorAll("[placeholder], [aria-label], [title]").forEach((element) => {
      for (const attribute of ["placeholder", "aria-label", "title"]) {
        if (element.hasAttribute(attribute)) element.setAttribute(attribute, text(element.getAttribute(attribute)));
      }
    });
    const lightframeLabel = document.querySelector("#accountSignIn .account-lightframe-label");
    const signInText = lightframeLabel?.querySelector("span");
    if (signInText) {
      signInText.textContent = "Sign in with ";
      lightframeLabel.prepend(signInText);
    }
  }

  function configureLanguageLinks() {
    const next = new URL(location.href);
    if (english) next.searchParams.delete("lang");
    else next.searchParams.set("lang", "en");
    for (const link of document.querySelectorAll("[data-locale-switch]")) {
      link.href = next.pathname + next.search + next.hash;
      link.hreflang = english ? "ko" : "en";
      link.lang = english ? "ko" : "en";
      link.textContent = english ? "한국어" : "EN";
      link.setAttribute("aria-label", english ? "한국어로 보기" : "View in English");
    }
    for (const link of document.querySelectorAll(".brand, .write-own")) {
      if (english) link.href = "./?lang=en";
    }
  }

  window.cssletterI18n = Object.freeze({ english, text, date });
  translateStatic();
  configureLanguageLinks();
})();
