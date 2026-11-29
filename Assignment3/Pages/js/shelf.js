

/* The user's shelf: each entry points to a book in the books array */
var shelfItems = [
  { bookId: 1, progress: 35 },
  { bookId: 2, progress: 70 },
  { bookId: 3, progress: 100 },
  { bookId: 4, progress: 0 }
];

var shelfSort = "progress-desc";    // selected sort option

/* Work out the status from the progress number */
function getStatus(progress) {
  if (progress >= 100) {
    return "completed";
  }
  if (progress > 0) {
    return "reading";
  }
  return "to-read";
}

var statusLabels = {
  "reading": "Currently Reading",
  "completed": "Completed",
  "to-read": "Want to Read"
};

/* Combine a shelf entry with its book data using find() */
function getShelfEntries() {
  return shelfItems.map(function (item) {
    var book = books.find(function (b) { return b.id === item.bookId; });
    return { book: book, progress: item.progress, status: getStatus(item.progress) };
  });
}

/* ---------- Stat cards (reduce) ---------- */
function renderStats() {
  var grid = document.getElementById("stats-grid");
  var entries = getShelfEntries();

  var totals = entries.reduce(function (acc, entry) {
    acc.total += 1;
    acc.progressSum += entry.progress;
    if (entry.status === "reading") { acc.reading += 1; }
    if (entry.status === "completed") { acc.completed += 1; }
    return acc;
  }, { total: 0, reading: 0, completed: 0, progressSum: 0 });

  var average = totals.total > 0 ? Math.round(totals.progressSum / totals.total) : 0;

  var cards = [
    { num: totals.total, label: "Total Books Saved" },
    { num: totals.reading, label: "Currently Reading" },
    { num: totals.completed, label: "Completed Books" },
    { num: average + "%", label: "Average Progress" }
  ];

  grid.textContent = "";
  cards.forEach(function (c) {
    var card = createEl("div", "stat-card");
    card.appendChild(createEl("span", "stat-num", c.num));
    card.appendChild(createEl("span", "stat-label", c.label));
    grid.appendChild(card);
  });
}


function createShelfCard(entry) {
  var book = entry.book;
  var card = createEl("article", "shelf-card");
  card.appendChild(createCoverImage(book));

  var info = createEl("div", "shelf-card-info");

  var pill = createEl("span", "status-pill", statusLabels[entry.status]);
  pill.classList.add(entry.status === "completed" ? "status-completed" : "status-reading");
  info.appendChild(pill);

  info.appendChild(createEl("h3", "", book.title));
  info.appendChild(createEl("p", "book-author", book.author));

  /* Progress bar - width is set from the data */
  var progressBox = createEl("div", "progress-container");
  var bar = createEl("div", "progress-bar");
  var fill = createEl("div", "progress-fill");
  if (entry.progress >= 100) {
    fill.classList.add("done");
  }
  fill.style.width = entry.progress + "%";
  bar.appendChild(fill);
  progressBox.appendChild(bar);

  var pagesRead = Math.round(book.pages * entry.progress / 100);
  progressBox.appendChild(createEl("span", "progress-text",
    entry.progress + "% complete • " + pagesRead + " of " + book.pages + " pages"));
  info.appendChild(progressBox);

  /* Buttons carry data-* attributes for the delegated handler */
  var actions = createEl("div", "shelf-card-actions");
  if (entry.progress < 100) {
    var moreBtn = createEl("button", "btn btn-sm btn-primary", "+10% Progress");
    moreBtn.type = "button";
    moreBtn.dataset.action = "progress";
    moreBtn.dataset.id = book.id;
    actions.appendChild(moreBtn);
  } else {
    actions.appendChild(createLink(pageUrl("study-hub", "assistant"), "btn btn-sm btn-secondary", "Ask Summary"));
  }
  actions.appendChild(createLink(pageUrl("study-hub", "quiz"), "btn btn-sm btn-outline", "Quiz Topic"));
  info.appendChild(actions);

  card.appendChild(info);
  return card;
}


function renderShelf() {
  var grid = document.getElementById("shelf-grid");

  var visible = getShelfEntries();

  visible.sort(function (a, b) {
    if (shelfSort === "progress-desc") { return b.progress - a.progress; }
    if (shelfSort === "progress-asc") { return a.progress - b.progress; }
    if (shelfSort === "title-asc") { return a.book.title.localeCompare(b.book.title); }
    return b.book.title.localeCompare(a.book.title);
  });

  grid.textContent = "";
  visible.forEach(function (entry) {
    grid.appendChild(createShelfCard(entry));
  });
  lazyLoadImages();
}

document.addEventListener("DOMContentLoaded", function () {
  var grid = document.getElementById("shelf-grid");
  var sortSelect = document.getElementById("shelf-sort");

  renderStats();
  renderShelf();

  sortSelect.addEventListener("change", function () {
    shelfSort = sortSelect.value;
    renderShelf();
  });

  /* Event delegation: one listener on the grid, uses find() to get the item */
  grid.addEventListener("click", function (e) {
    if (e.target.dataset.action !== "progress") {
      return;
    }
    var id = Number(e.target.dataset.id);
    var item = shelfItems.find(function (s) { return s.bookId === id; });
    if (item) {
      item.progress = Math.min(100, item.progress + 10);
      renderStats();   // reduce() recalculates the summary
      renderShelf();
    }
  });
});
