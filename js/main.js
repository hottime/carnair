if (
  location.protocol === "http:" &&
  location.hostname !== "localhost" &&
  location.hostname !== "127.0.0.1"
) {
  location.replace("https://" + location.href.slice(7));
}

const I18N = {
  en: {
    pageTitle: "CARNAIR | Flying Car & UAM Mobility Hub",
    navFocus: "Focus Areas",
    navQna: "Q&A & Posts",
    toggleLabel: "KO",
    heroTitle: "CARNAIR Mobility Hub",
    heroLead: "Flying cars, drone cars, eVTOL, and UAM insights for operators and researchers",
    ctaQna: "Post Q&A or Contribution",
    ctaFocus: "Explore Focus Areas",
    focusHeading: "Core Focus Areas",
    card1Title: "Flying Cars & Drone Cars",
    card1Desc: "Road-air dual vehicles, flight testing, and commercialization trends",
    card2Title: "eVTOL & UAM Infrastructure",
    card2Desc: "Vertical takeoff aircraft, vertiports, airspace control, and certification",
    card3Title: "Industry Collaboration & Posts",
    card3Desc: "Press releases, technical notes, and inquiries from companies and researchers",
    qnaHeading: "Q&A & Contributions (giscus)",
    qnaDesc: "Sign in with a GitHub account to ask questions, collaborate, or submit notes.",
    qnaNote: "For related information, page updates and comments are all welcome. (Excluding spam)"
  },
  ko: {
    pageTitle: "CARNAIR | 플라잉카·UAM 모빌리티 허브",
    navFocus: "집중 분야",
    navQna: "문답·기고",
    toggleLabel: "EN",
    heroTitle: "CARNAIR 모빌리티 허브",
    heroLead: "플라잉카 · 드론카 · eVTOL · UAM 정보 공유 및 사업자·연구자 소통 공간",
    ctaQna: "문답 및 기고 남기기",
    ctaFocus: "집중 분야 보기",
    focusHeading: "핵심 집중 분야",
    card1Title: "플라잉카 & 드론카",
    card1Desc: "주행·비행 겸용 기체, 시험비행 및 상용화 동향",
    card2Title: "eVTOL & UAM 인프라",
    card2Desc: "수직이착륙기, 버티포트, 관제·인증 생태계",
    card3Title: "사업자 협업 & 기고",
    card3Desc: "관련 기업·개발사·연구자 보도자료 및 질의응답",
    qnaHeading: "문답 & 기고 게시판 (giscus)",
    qnaDesc: "GitHub 계정으로 질문, 협업 문의, 기고 내용을 남길 수 있습니다.",
    qnaNote: "관련 정보에 대해서는 페이지 구성 댓글 모두 가능합니다. (스팸제외)"
  }
};

function syncGiscusLang(lang) {
  const iframe = document.querySelector("iframe.giscus-frame");
  if (!iframe || !iframe.contentWindow) return;
  iframe.contentWindow.postMessage(
    { giscus: { setConfig: { lang } } },
    "https://giscus.app"
  );
}

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = dict.toggleLabel;
  }

  localStorage.setItem("carnair_lang", lang);
  syncGiscusLang(lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("carnair_lang");
  const initialLang = savedLang || "en";

  applyLanguage(initialLang);

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.lang === "ko" ? "ko" : "en";
      applyLanguage(current === "en" ? "ko" : "en");
    });
  }

  window.addEventListener("message", (event) => {
    if (event.origin !== "https://giscus.app") return;
    if (event.data && event.data.giscus) {
      const current = document.documentElement.lang === "ko" ? "ko" : "en";
      syncGiscusLang(current);
    }
  });
});