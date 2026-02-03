// Selecting the Element(s)
const video = document.querySelector('.player');
const canvas = document.querySelector('.photo');
const ctx = canvas.getContext('2d');
const strip = document.querySelector('.strip');
const snap = document.querySelector('.snap');

// Adding the Functionalities
const mediaConstraints = {
  audio: false,
  video: {
    width: { min: 1024, ideal: 1280, max: 1920 },
    height: { min: 576, ideal: 720, max: 1080 },
    facingMode: 'environment',
  },
};

async function getVideo() {
  try {
    const grantPermission = await navigator.mediaDevices.getUserMedia(
      mediaConstraints
    );
    video.srcObject = grantPermission;
    await video.play();
  } catch (error) {
    if (error.message.match(/not allowed by the user agent/i)) {
      alert('Access Needed to use this service, Allow Access');
    }
  }
}

function paintToCanvas() {
  const width = video.videoWidth;
  const height = video.videoHeight;
  canvas.width = width;
  canvas.height = height;

  return setInterval(() => {
    ctx.drawImage(video, 0, 0, width, height);
  }, 30);
}

function takePhoto() {
  // play the sound
  snap.currentTime = 0;
  snap.play();

  // take the photo out of the canvas
  const data = canvas.toDataURL('image/jpeg');
  const link = document.createElement('a');
  link.href = data;
  link.setAttribute('download', 'omodudu');
  link.innerHTML = /*html*/ `<img src="${data}" alt="Omodudu">`;
  strip.insertBefore(link, strip.firstChild);
}

video.addEventListener('canplay', paintToCanvas);

getVideo();
