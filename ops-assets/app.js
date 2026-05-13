document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-open-mobile-nav]");
  if (!target) return;
  const nav = document.querySelector(".mobile-nav");
  if (nav) nav.scrollIntoView({ behavior: "smooth", block: "start" });
});
