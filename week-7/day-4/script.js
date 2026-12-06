// Week 7 Day 2: YOUR list. Same 4 steps as the TV/Movie Journal, your own code.
// More help and Stuck? boxes are on the Moodle page.

const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const myListBox = document.getElementById("my-list");
const clearButton = document.getElementById("clear-btn");

let myList = [];

// Step 1: search and show each result with a ★ Add button
//   - Make an async function called search.
//   - Inside it: make url with backticks. Use your URL from Moodle and put
//     ${searchBox.value} where "dune" or "lauren" was.
//   - Fetch url into response, then response.json() into data.
//   - Make items: books use data.docs, actors use data.
//   - Set results.textContent to "".
//   - forEach over items:
//       - make name: books use item.title, actors use item.person.name
//       - make an li called row with the text name
//       - make a button called addButton with the text "★ Add".
//         When it is clicked, call addToList(name).
//       - put addButton inside row, then row inside results
//   - After the function: searchButton calls search on click.
async function search() {
  const url = `https://openlibrary.org/search.json?q=${searchBox.value}&limit=10`;
  const response = await fetch(url);
  const data = await response.json();
  const items = data.docs;

  results.textContent = "";
  items.forEach(function (item) {
    results.appendChild(makeCard(item));
  });
}
searchButton.addEventListener("click", search);

function makeCard(item) {
  const name = item.title;

  const card = document.createElement("div");
  card.className = "bg-white rounded-xl shadow p-4";

  if (myList.includes(name)) {
    card.classList.add("ring-2", "ring-amber-400");
  }

  if (item.cover_i) {
    const picture = document.createElement("img");
    picture.src = `https://covers.openlibrary.org/b/id/${item.cover_i}.jpg`;
    picture.alt = name;
    picture.className = "h-64 mx-auto rounded-lg mb-3";

    card.appendChild(picture);
  }

  const title = document.createElement("h2");
  title.className = "text-lg font-semibold";
  title.textContent = name;

  const addButton = document.createElement("button");
  addButton.className =
    "mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100";
  addButton.textContent = "★ Add";
  addButton.addEventListener("click", function () {
    addToList(name);
    card.classList.add("ring-2", "ring-amber-400");
  });

  card.appendChild(title);
  card.appendChild(addButton);
  return card;
}

// Step 2: add a name to myList, and save it
//   - Make a function called addToList that takes name.
//   - Push name into myList.
//   - Save myList in localStorage as "myList" (use JSON.stringify).
//   - Call showList().
function addToList(name) {
  myList.push(name);

  localStorage.setItem("myList", JSON.stringify(myList));

  showList();
}

// Step 3: show my list
//   - Make a function called showList.
//   - Set myListBox.textContent to "".
//   - forEach over myList: make an li called row with the text name.
//     Add row to myListBox.
function showList() {
  myListBox.textContent = "";

  myList.forEach(function (name) {
    const row = document.createElement("li");

    row.className = "list-group-item";
    row.textContent = `★ ${name}`;

    myListBox.appendChild(row);
  });
}

// Step 4: load my list when the page opens (not inside a function)
//   - Get "myList" from localStorage into a variable called saved.
//   - If saved has something, JSON.parse it into myList.
//   - Call showList().
const saved = localStorage.getItem("myList");

if (saved) {
  myList = JSON.parse(saved);
}

showList();

function clearMyList() {
  myList = [];
  localStorage.removeItem("myList");
  showList();
}
clearButton.addEventListener("click", clearMyList);

const noteName = document.getElementById("note-name");
const noteStars = document.getElementById("note-stars");
const noteText = document.getElementById("note-text");
const noteSaveButton = document.getElementById("note-save");
const notesBox = document.getElementById("notes");

let notes = [];

function saveNote() {
  const note = {
    name: noteName.value,
    stars: Number(noteStars.value),
    text: noteText.value,
  };

  notes.unshift(note);
  localStorage.setItem("notes", JSON.stringify(notes));
  showNotes();
}

noteSaveButton.addEventListener("click", saveNote);

function showNotes() {
  notesBox.textContent = "";

  notes.forEach(function (note) {
    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow p-4";

    const title = document.createElement("h3");
    title.textContent = note.name;

    const stars = document.createElement("p");
    stars.textContent = "★".repeat(note.stars);

    const text = document.createElement("p");
    text.textContent = note.text;

    card.appendChild(title);
    card.appendChild(stars);
    card.appendChild(text);

    notesBox.appendChild(card);
  });
}
