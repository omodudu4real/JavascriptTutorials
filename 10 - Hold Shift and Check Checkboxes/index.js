const inputField = document.querySelectorAll('.item input[type="checkbox"]');

let lastChecked = null;

function clickHandler(e) {
  if (e.shiftKey && this.checked) {
    // loop through the entire input field to check if the box is previously checked or not
    let inBetween = false;
    inputField.forEach((inputCheckbox) => {
      if (inputCheckbox === this || inputCheckbox === lastChecked) {
        inBetween = !inBetween; // switches the inBetween so that when looping it's initially false and when there is a click it switches to true and stay true until the next click or shiftKey + click occurs
      }
      if (inBetween) {
        inputCheckbox.checked = true; // check the boxes in between the selected boxes
      }
    });
  }

  lastChecked = this;
}

inputField.forEach((inputCheckbox) => {
  inputCheckbox.addEventListener("click", clickHandler);
});
