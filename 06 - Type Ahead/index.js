function myDebounce(cb, ms = 500) {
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

const url =
  "https://gist.githubusercontent.com/Miserlou/c5cd8364bf9b2420bb29/raw/2bf258763cdddd704f8ffd3ea9a3e81d25e2c6f6/cities.json";

const cityNames = [];
const searchInput = document.querySelector(".search");
const suggestions = document.querySelector(".suggestions");

const request = new Request(url, {
  method: "GET",
});

fetch(request)
  .then((value) => {
    return value.json();
  })
  .then((data) => {
    return cityNames.push(...data);
  });

function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const filteredCIty = (wordTyped, cityAndState) => {
  return cityAndState.filter((places) => {
    const regex = new RegExp(wordTyped, "gi");
    return places.city.match(regex) || places.state.match(regex);
  });
};

function displayCityOrStates() {
  const filteredFunction = filteredCIty(this.value, cityNames);
  const newHtml = filteredFunction
    .map((places) => {
      const regex = new RegExp(this.value, "gi");
      const cities = places.city.replace(
        regex,
        `<span class='hl'>${this.value}</span>`
      );
      const states = places.state.replace(
        regex,
        `<span class='hl'>${this.value}</span>`
      );
      return `
    <li>
      <span class="name">${cities}, ${states}</span>
      <span class="population">${numberWithCommas(places.population)}</span>
    </li>
    `;
    })
    .join("");
  suggestions.innerHTML = newHtml;
}

searchInput.addEventListener("input", myDebounce(displayCityOrStates, 1000));
