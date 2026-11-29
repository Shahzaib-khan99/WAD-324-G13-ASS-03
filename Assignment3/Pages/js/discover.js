
var shortlist = [];            


function createDiscoverCard(book) {
  var isSaved = shortlist.includes(book.id);

  var card = createEl("article", "discover-card");
  if (isSaved) {
    card.classList.add("selected");
  }

 
  var coverCol = createEl("div", "discover-cover-col");
  coverCol.appendChild(createCoverImage(book));
  card.appendChild(coverCol);

  
  var content = createEl("div", "discover-card-content");

  var header = createEl("div", "discover-card-header");
  var titleBox = createEl("div");
  titleBox.appendChild(createEl("h3", "book-title", book.title));
  titleBox.appendChild(createEl("p", "book-author", book.author + " • " + book.publisher));
  header.appendChild(titleBox);
  header.appendChild(createEl("span", "match-badge", book.match + "% Match"));
  content.appendChild(header);

  var tags = createEl("div", "tags-row");
  book.tags.forEach(function (tag) {
    tags.appendChild(createEl("span", "chip-sm", tag));
  });
  tags.appendChild(createEl("span", "chip-sm", book.pages + " pages"));
  content.appendChild(tags);

  content.appendChild(createEl("p", "book-summary", book.summary));

  var actions = createEl("div", "card-actions");
  actions.style.maxWidth = "320px";

  /* data-action + data-id are read later by the delegated click handler */
  var saveBtn = createEl("button", "btn btn-sm btn-outline", isSaved ? "✓ Saved" : "Save to Shelf");
  saveBtn.type = "button";
  saveBtn.dataset.action = "toggle-save";
  saveBtn.dataset.id = book.id;
  if (isSaved) {
    saveBtn.classList.add("saved");
  }
  actions.appendChild(saveBtn);

  var openLink = createLink("https://openlibrary.org/isbn/" + book.isbn, "btn btn-sm btn-primary", "Open Edition");
  openLink.target = "_blank";
  openLink.rel = "noopener";
  actions.appendChild(openLink);

  content.appendChild(actions);
  card.appendChild(content);
  return card;
}

function renderBooks() {
  var list = document.getElementById("book-list");
  var info = document.getElementById("results-info");

  /* copy the array with slice(), then order by best match (high to low) */
  var visible = books.slice().sort(function (a, b) { return b.match - a.match; });

  list.textContent = "";   // remove old cards

  visible.forEach(function (book) {
    list.appendChild(createDiscoverCard(book));
  });

  info.textContent = visible.length + " books in the library";
  lazyLoadImages();
}


function renderSummary() {
  var stats = document.getElementById("summary-stats");
  var list = document.getElementById("shortlist-list");

  /* find() every saved id and get the full book object */
  var savedBooks = shortlist.map(function (id) {
    return books.find(function (b) { return b.id === id; });
  });


  var totalPages = savedBooks.reduce(function (sum, b) { return sum + b.pages; }, 0);
  var totalMatch = savedBooks.reduce(function (sum, b) { return sum + b.match; }, 0);
  var avgMatch = savedBooks.length > 0 ? Math.round(totalMatch / savedBooks.length) : 0;

  stats.textContent = "";
  stats.appendChild(createEl("div", "", "Books saved: " + savedBooks.length));
  stats.appendChild(createEl("div", "", "Total pages: " + totalPages));
  stats.appendChild(createEl("div", "", "Average match: " + avgMatch + "%"));

  list.textContent = "";
  if (savedBooks.length === 0) {
    list.appendChild(createEl("li", "", "Nothing saved yet. Click \"Save to Shelf\" on any book."));
    return;
  }
  savedBooks.forEach(function (book) {
    var li = createEl("li");
    li.appendChild(createEl("span", "", book.title + " (" + book.pages + " pages)"));
    var removeBtn = createEl("button", "btn btn-sm btn-outline", "Remove");
    removeBtn.type = "button";
    removeBtn.dataset.action = "remove";
    removeBtn.dataset.id = book.id;
    li.appendChild(removeBtn);
    list.appendChild(li);
  });
}


function toggleBook(id) {
  /* find() proves the book exists in the dataset */
  var book = books.find(function (b) { return b.id === id; });
  if (!book) {
    return;
  }
  if (shortlist.includes(id)) {
    shortlist = shortlist.filter(function (savedId) { return savedId !== id; });
  } else {
    shortlist.push(id);
  }
  renderBooks();
  renderSummary();
}

/* ---------- Start-up ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var bookList = document.getElementById("book-list");
  var shortlistList = document.getElementById("shortlist-list");

  renderBooks();
  renderSummary();

  /* EVENT DELEGATION #1: one listener on the whole book list */
  bookList.addEventListener("click", function (e) {
    if (e.target.dataset.action === "toggle-save") {
      toggleBook(Number(e.target.dataset.id));
    }
  });

  /* EVENT DELEGATION #2: remove buttons in the summary list */
  shortlistList.addEventListener("click", function (e) {
    if (e.target.dataset.action === "remove") {
      toggleBook(Number(e.target.dataset.id));
    }
  });
});
