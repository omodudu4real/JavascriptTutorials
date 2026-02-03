// Selecting the Element(s)
const words = document.querySelector('.words');
let paragraph = document.createElement('p');
words.appendChild(paragraph);

// Attaching Functionality
window.SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
const voiceRecognision = new SpeechRecognition();
voiceRecognision.interimResults = true;

// Adding Event Listeners
voiceRecognision.addEventListener('result', (e) => {
  console.log(e);
});

voiceRecognision.start();
