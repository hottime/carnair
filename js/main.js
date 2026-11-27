// HTTPS 강제 전환 (로컬 localhost 제외)
if (
  location.protocol === "http:" &&
  location.hostname !== "localhost" &&
  location.hostname !== "127.0.0.1"
) {
  location.replace("https://" + location.href.slice(7));
}

// giscus placeholder 설정 여부 확인
document.addEventListener("DOMContentLoaded", () => {
  const giscusScript = document.querySelector("#giscus-wrapper script[src*='giscus.app']");
  const wrapper = document.getElementById("giscus-wrapper");

  if (!giscusScript || !wrapper) return;

  const repo = giscusScript.getAttribute("data-repo") || "";
  if (repo.includes("YOUR_GITHUB_ID")) {
    const notice = document.createElement("p");
    notice.style.cssText = "color:#b45309;font-size:0.9rem;margin-bottom:12px;";
    notice.textContent =
      "안내: giscus.app에서 발급한 data-repo, data-repo-id, data-category-id 값을 index.html에 입력해야 문답 위젯이 정상 표시됩니다.";
    wrapper.prepend(notice);
  }
});