/* Get Our Elements */
const player = document.querySelector(".player");
const video = player.querySelector(".viewer");
const progress = player.querySelector(".progress");
const progressBar = player.querySelector(".progress__filled");
const toggle = player.querySelector(".toggle");
const skipButtons = player.querySelectorAll("[data-skip]");
const ranges = player.querySelectorAll(".player__slider");

/* our functionaluty */
function togglePlay(e) {
  video.paused ? video.play() : video.pause();
}

function toggleButton() {
  const icon = this.paused ? "►" : "❚ ❚";
  toggle.textContent = icon;
}

function skip() {
  video.currentTime += Number(this.dataset.skip); // you can use parseFloat in place of Number
}

function rangeSlidders() {
  video[this.name] = this.value;
  console.log(this.value);
}

function videoProgress() {
  const videoPercentage = (video.currentTime / video.duration) * 100 + "%";
  progressBar.style.flexBasis = videoPercentage;
}

function scrub(e) {
  const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
  video.currentTime = scrubTime;
}

/* our event listener */
video.addEventListener("click", togglePlay);
video.addEventListener("play", toggleButton);
video.addEventListener("pause", toggleButton);
toggle.addEventListener("click", togglePlay);
video.addEventListener("timeupdate", videoProgress);

skipButtons.forEach((skipBotton) => {
  skipBotton.addEventListener("click", skip);
});

ranges.forEach((range) => {
  range.addEventListener("change", rangeSlidders);
  range.addEventListener("mousemove", rangeSlidders);
});

let mouseDown = false;

progress.addEventListener("mousemove", (e) => {
  mouseDown && scrub(e);
});

progress.addEventListener("click", scrub);

progress.addEventListener("mousedown", () => {
  mouseDown = true;
});
progress.addEventListener("mouseup", () => {
  mouseDown = false;
});

/*
New features
Plays or Pauses the video with a space key
Increase or Decrease the volume with arrow keys
Speed or Slowdown the playback with arrow keys
 */
video.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    video.paused ? video.play() : video.pause();
  } else if (e.code === "ArrowUp") {
    if (video.volume >= 1) {
      video.volume = video.volume;
    } else {
      video.volume = video.volume + 0.05;
    }
  } else if (e.code === "ArrowDown") {
    if (video.volume <= 0) {
      video.volume = video.volume;
    } else {
      video.volume = video.volume - 0.05;
    }
  } else if (e.code === "ArrowLeft") {
    if (video.playbackRate <= 0.5) {
      video.playbackRate = video.playbackRate;
    } else {
      video.playbackRate = video.playbackRate - 0.1;
    }
  } else if (e.code === "ArrowRight") {
    if (video.playbackRate >= 2) {
      video.playbackRate = video.playbackRate;
    } else {
      video.playbackRate = video.playbackRate + 0.1;
    }
  } else return;
});
