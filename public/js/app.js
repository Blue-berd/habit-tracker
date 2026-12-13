const modal = document.querySelector("#addModal");
document.querySelector("#openAdd")?.addEventListener("click", () => {
  modal.hidden = false;
  modal.querySelector("input").focus();
});
document
  .querySelector("#closeAdd")
  ?.addEventListener("click", () => (modal.hidden = true));
modal?.addEventListener("click", (event) => {
  if (event.target === modal) modal.hidden = true;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) modal.hidden = true;
});
