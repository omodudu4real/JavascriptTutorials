const display = document.querySelector("body");

const myArray = [];
const secreteWord = "omodudu";

window.addEventListener("keydown", (e) => {
  myArray.push(e.key);
  myArray.splice(-secreteWord.length - 1, myArray.length - secreteWord.length);
  if (
    myArray.join("").match(secreteWord) ||
    myArray.join("").match(secreteWord.toUpperCase())
  ) {
    // console.log("DING! DING!!");
    // cornify_add();

    display.innerHTML = `DING! DING!! Secrete Word found and the secrete word is: ${
      myArray.join("").match(secreteWord) ||
      myArray.join("").match(secreteWord.toUpperCase())
    }`;
  }
});
