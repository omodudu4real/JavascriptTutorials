window.addEventListener("keydown", (event) => {
  const audio = document.querySelector(`audio[data-key='${event.keyCode}']`); // select the audio element
  if (!audio) return; // terminate the function early if no key presses matches
  audio.currentTime = 0; // restart from the start i.e the playback position
  audio.play(); // play the audio file associated with the selected element

  const key = document.querySelector(`.key[data-key='${event.keyCode}']`); // select the div element that contains the the alphabet for visual
  key.classList.add("playing"); // add the playing css property when the key is pressed

  //   setTimeout(() => {
  //     key.classList.remove("playing"); // removes the playing after 70 mulliseconds
  //   }, 70);
});

const keys = document.querySelectorAll(`.key`);
keys.forEach((key) => {
  key.addEventListener("transitionend", removeClass);
});

function removeClass() {
  this.classList.remove("playing");
}
