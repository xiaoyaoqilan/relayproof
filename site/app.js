document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.scroll).scrollIntoView({ behavior: "smooth" });
  });
});

const tabs = document.querySelectorAll(".tab");
const panels = {
  audit: document.querySelector("#tab-audit"),
  report: document.querySelector("#tab-report"),
  public: document.querySelector("#tab-public")
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    Object.values(panels).forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    panels[tab.dataset.tab].classList.add("active");
  });
});
