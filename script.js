const header = document.querySelector(".site-header");
const rakutenCtas = document.querySelectorAll('[data-analytics="rakuten_cta"]');

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

rakutenCtas.forEach((cta) => {
  cta.addEventListener("click", () => {
    if (typeof window.gtag !== "function") {
      return;
    }

    window.gtag("event", "select_content", {
      content_type: "rakuten_cta",
      item_id: cta.dataset.analyticsLocation || "unknown",
      link_url: cta.href,
    });
  });
});
