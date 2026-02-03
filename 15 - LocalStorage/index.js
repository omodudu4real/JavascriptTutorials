// Selecting the Elements
const formSelect = document.querySelector('.add-items');
const displayListItems = document.querySelector('.plates');
const listItems = JSON.parse(localStorage.getItem('itemLists')) || [];

// Defining the functionality
function submitList(e) {
  e.preventDefault();
  const textTyped = this.querySelector('[name=item]').value;
  const obj = {
    textTyped,
    status: false,
  };
  this.reset();
  listItems.push(obj);
  localStorage.setItem('itemLists', JSON.stringify(listItems));
  displayList(listItems, displayListItems);
}

function displayList(array = [], displayArray) {
  displayArray.innerHTML = array
    .map((elements, index) => {
      return /*html*/ `
        <li>
          <input
            type="checkbox"
            data-index="${index}"
            id="item${index}"
            ${elements.status ? 'checked' : ''} />
          <label for="item${index}">${elements.textTyped}</label>
        </li>
      `;
    })
    .join('');
}

function toggleClick(event) {
  if (!event.target.matches('input')) return;
  const index = event.target.dataset.index;
  listItems[index].status = !listItems[index].status;
  localStorage.setItem('itemLists', JSON.stringify(listItems));
  displayList(listItems, displayListItems);
}

displayList(listItems, displayListItems);

// Attaching the Event Listener
formSelect.addEventListener('submit', submitList);
displayListItems.addEventListener('click', toggleClick);
