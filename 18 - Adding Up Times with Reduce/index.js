// Selecting the Element(s)
const videoTime = document.querySelectorAll('[data-time]');

// Attaching the Functionality
const convertedNodes = Array.from(videoTime); // Converting nodeList into an array

const seconds = convertedNodes
  .map((timeStamp) => {
    return timeStamp.dataset.time;
  })
  .map((timeCode) => {
    const [min, sec] = timeCode.split(':').map(Number);
    return min * 60 + sec;
  })
  .reduce((acc, curr) => {
    return acc + curr;
  }, 0);

const hours = Math.floor(seconds / 3600);

const secRemaining = seconds - hours * 3600;

const mins = Math.floor(secRemaining / 60);

const secondsRemain = secRemaining - mins * 60;

console.log(hours, mins, secondsRemain);
