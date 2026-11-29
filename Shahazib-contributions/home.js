

var features = [
  { icon: "📖", title: "Discover Catalog", text: "Browse our complete collection of curated books and structured learning paths.", link: "Browse Books →", page: "discover" },
  { icon: "🔖", title: "My Reading Shelf", text: "Track saved books, monitor reading progress percentages, and manage completed titles.", link: "Open My Shelf →", page: "shelf" },
  { icon: "🤖", title: "AI Library Assistant", text: "Ask questions about book recommendations, study plans, or complex concepts.", link: "Ask Assistant →", page: "study-hub", hash: "assistant" },
  { icon: "📝", title: "AI Quiz & Dictionary", text: "Generate custom multiple-choice quizzes and look up vocabulary definitions while reading.", link: "Start Practicing →", page: "study-hub", hash: "quiz" }
];

/* Build one trending book card */
function createTrendingCard(book) {
  var card = createEl("article", "book-card");

  var coverWrap = createEl("div", "book-cover-wrapper");
  coverWrap.appendChild(createCoverImage(book));
  coverWrap.appendChild(createEl("span", "match-tag", book.match + "% Match"));
  card.appendChild(coverWrap);

  var body = createEl("div", "card-body");
  body.appendChild(createEl("h3", "book-title", book.title));
  body.appendChild(createEl("p", "book-author", book.author));
  body.appendChild(createEl("p", "book-summary", book.shortSummary));

  var actions = createEl("div", "card-actions");
  actions.appendChild(createLink(pageUrl("shelf"), "btn btn-sm btn-outline", "Save to Shelf"));
  actions.appendChild(createLink(pageUrl("discover"), "btn btn-sm btn-primary", "View Details"));
  body.appendChild(actions);

  card.appendChild(body);
  return card;
}

/* Build one feature card */
function createFeatureCard(feature) {
  var card = createLink(pageUrl(feature.page, feature.hash), "feature-card");
  card.appendChild(createEl("span", "feature-icon", feature.icon));
  card.appendChild(createEl("h3", "", feature.title));
  card.appendChild(createEl("p", "", feature.text));
  card.appendChild(createEl("span", "feature-link-text", feature.link));
  return card;
}

document.addEventListener("DOMContentLoaded", function () {
  var trendingGrid = document.getElementById("trending-grid");
  var featuresGrid = document.getElementById("features-grid");

  /* filter() keeps only trending books; forEach() adds each card */
  books
    .filter(function (book) { return book.trending; })
    .forEach(function (book) {
      trendingGrid.appendChild(createTrendingCard(book));
    });

  /* map() turns each feature object into a DOM element */
  features
    .map(createFeatureCard)
    .forEach(function (card) {
      featuresGrid.appendChild(card);
    });

  
  lazyLoadImages();

  var form = document.getElementById("home-search-form");
  var input = document.getElementById("home-search");
  var searchSection = document.getElementById("search-section");
  var trendingSection = document.getElementById("trending-section");
  var searchGrid = document.getElementById("search-grid");
  var searchInfo = document.getElementById("search-info");
  var searchFeaturesGrid = document.getElementById("search-features");
  var searchFeaturesTitle = document.getElementById("search-features-title");
  var openLibraryLink = document.getElementById("openlibrary-link");

  /* Find the books whose title, author, category or tags contain the text */
  function searchBooks(text) {
    var words = text.toLowerCase().split(" ").filter(function (w) { return w !== ""; });
    return books.filter(function (book) {
      var haystack = (book.title + " " + book.author + " " + book.category + " " +
                      book.tags.join(" ") + " " + book.publisher + " " + book.isbn + " " +
                      book.summary).toLowerCase();
      /* every typed word must appear somewhere in the book's text */
      return words.every(function (word) { return haystack.includes(word); });
    });
  }

  /* Search the rest of the site too: the feature/tool cards */
  function searchFeatures(text) {
    var words = text.toLowerCase().split(" ").filter(function (w) { return w !== ""; });
    return features.filter(function (f) {
      var haystack = (f.title + " " + f.text).toLowerCase();
      return words.every(function (word) { return haystack.includes(word); });
    });
  }

  function showSearch() {
    var text = input.value.trim();

    /* empty box: go back to the normal home page */
    if (text === "") {
      searchSection.hidden = true;
      trendingSection.hidden = false;
      return;
    }

    var found = searchBooks(text);
    var foundFeatures = searchFeatures(text);
    searchSection.hidden = false;
    trendingSection.hidden = true;
    searchGrid.textContent = "";
    searchFeaturesGrid.textContent = "";
    searchFeaturesTitle.hidden = foundFeatures.length === 0;
    foundFeatures.forEach(function (f) { searchFeaturesGrid.appendChild(createFeatureCard(f)); });
    openLibraryLink.href = "https://openlibrary.org/search?q=" + encodeURIComponent(text);

    if (found.length === 0 && foundFeatures.length === 0) {
      searchInfo.textContent = "No results for \"" + text + "\".";
      searchGrid.appendChild(createEl("p", "empty-state", "No books found. Try words like 'machine learning', 'habits' or 'sci-fi'."));
    } else {
      searchInfo.textContent = found.length + " book(s) found in the whole library (" + books.length + " books) for \"" + text + "\".";
      found.forEach(function (book) {
        searchGrid.appendChild(createTrendingCard(book));
      });
    }
    lazyLoadImages();
  }

  /* Results update while typing... */
  input.addEventListener("input", showSearch);

  
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    showSearch();
    if (!searchSection.hidden) {
      searchSection.scrollIntoView({ behavior: "smooth" });
    }
  });

  document.getElementById("clear-search").addEventListener("click", function () {
    input.value = "";
    showSearch();
    input.focus();
  });
});
