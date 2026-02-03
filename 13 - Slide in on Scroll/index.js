function myDebounce(cb, ms = 30) {
  let timeout;
  return function () {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      cb();
    }, ms);
  };
}

const slidderImages = document.querySelectorAll(".slide-in");

function checkSlide(e) {
  slidderImages.forEach((slidderImage) => {
    // half way through the image
    const slidderImageAt =
      window.scrollY + window.innerHeight - slidderImage.height / 2;
    // at the bottom of the image
    const imageBottom = slidderImage.offsetTop + slidderImage.height;
    const isHalfShown = slidderImageAt > slidderImage.offseetTop;
    const isNotScrolledPast = window.scrollY < imageBottom;

    if (isNotScrolledPast && isHalfShown) {
      slidderImage.classList.add("active");
    } else {
      slidderImage.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", myDebounce(checkSlide, 100));
