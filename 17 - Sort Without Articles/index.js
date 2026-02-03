// Selecting the Element(s)
const bands = [
  'The Plot in You',
  'The Devil Wears Prada',
  'Pierce the Veil',
  'Norma Jean',
  'The Bled',
  'Say Anything',
  'The Midway State',
  'We Came as Romans',
  'Counterparts',
  'Oh, Sleeper',
  'A Skylit Drive',
  'Anywhere But Here',
  'An Old Dog',
];
const artist = document.querySelector('#bands');

// Attaching the Functionalities
function displayBand(band, show) {
  show.innerHTML = band
    .map((element) => {
      return element.replace(/^(a|an|the)\s+/i, ''); // removes the article from band name
    })
    .sort((a, b) => {
      return a.localeCompare(b); // sort the band alphabeticallly
    })
    .map((element) => {
      return /*html*/ `
        <li>${element}</li>
      `;
    })
    .join('');
}

displayBand(bands, artist);
