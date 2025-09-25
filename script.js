const saturnImage = document.querySelector("main img");
const modal = document.getElementById("subscribeModal");
const closeBtn = modal.querySelector(".close");

saturnImage.addEventListener("click", () => {
  modal.showModal();
});

saturnImage.addEventListener("keypress", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    modal.showModal();
  }
});

closeBtn.addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("cancel", (e) => {
  e.preventDefault();
  modal.close();
});
