const panels = document.querySelectorAll(".panel"); //select all class with name of panel and assign it to panels

function toggleActive() {
  this.classList.toggle("open-active");
}

function toggleOpen() {
  this.classList.toggle("open");
}

panels.forEach((panel) => {
  panel.addEventListener("click", toggleOpen);
});

panels.forEach((panel) => {
  panel.addEventListener("click", toggleActive);
});
