setInterval(() => {
  const time = new Date();
  const timeInSeconds = time.getSeconds();
  const secondsDegrees = (timeInSeconds / 60) * 360 + 90;
  const secondsElement = document.querySelector(".second-hand");
  secondsElement.style.transform = `rotate(${secondsDegrees}deg)`;

  const timeInMinutes = time.getMinutes();
  const minutesDegrees = (timeInMinutes / 60) * 360 + 90;
  const minutesElement = document.querySelector(".min-hand");
  minutesElement.style.transform = `rotate(${minutesDegrees}deg)`;

  const timeInHour = time.getHours();
  const hoursDegrees = (timeInHour / 12) * 360 + 90;
  const hoursElement = document.querySelector(".hour-hand");
  hoursElement.style.transform = `rotate(${hoursDegrees}deg)`;

  if (Math.round(secondsDegrees) === 444) {
    secondsElement.classList.add("rotation-fix");
  } else {
    secondsElement.classList.remove("rotation-fix");
  }

  if (Math.round(minutesDegrees) === 2124) {
    minutesElement.classList.add("rotation-fix");
  } else {
    minutesElement.classList.remove("rotation-fix");
  }

  if (Math.round(hoursDegrees) === 13320) {
    hoursElement.classList.add("rotation-fix");
  } else {
    hoursElement.classList.remove("handm");
  }
}, 1000);
