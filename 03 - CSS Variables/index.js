const inputs = document.querySelectorAll(".controls input");
inputs.forEach((input) => {
  input.addEventListener("change", updateHandler);
  input.addEventListener("mousemove", updateHandler);
});

function updateHandler() {
  const suffix = this.dataset.sizing || "";
  document.documentElement.style.setProperty(
    `--${this.name}`,
    this.value + suffix
  );
}
console.log("omodudu");
