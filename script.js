(() => {
  const tabs = [...document.querySelectorAll(".tab")];
  const panels = [...document.querySelectorAll(".panel")];
  const slideNumber = document.getElementById("slideNumber");
  const progressBar = document.getElementById("progressBar");
  let active = 0;

  function show(index) {
    active = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const on = i === active;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", String(on));
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== active;
      panel.classList.toggle("is-active", i === active);
    });
    slideNumber.textContent = `${String(active + 1).padStart(2, "0")} / ${String(tabs.length).padStart(2, "0")}`;
    progressBar.style.width = `${((active + 1) / tabs.length) * 100}%`;
  }

  tabs.forEach((tab, i) => tab.addEventListener("click", () => show(i)));
  document.getElementById("prev").addEventListener("click", () => show(active - 1));
  document.getElementById("next").addEventListener("click", () => show(active + 1));

  document.addEventListener("keydown", (e) => {
    if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); show(active + 1); }
    if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); show(active - 1); }
    if (e.key === "Escape") closeModal();
  });

  const modal = document.getElementById("roadModal");
  const details = [...document.querySelectorAll("[data-detail]")];
  function openModal(kind) {
    details.forEach(d => d.hidden = d.dataset.detail !== kind);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-road-open]").forEach(btn =>
    btn.addEventListener("click", () => openModal(btn.dataset.roadOpen))
  );
  document.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", closeModal));

  show(0);
})();