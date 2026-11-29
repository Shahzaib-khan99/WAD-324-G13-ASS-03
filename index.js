var books = [
  {
    id: 1,
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    publisher: "O'Reilly Media",
    category: "Technology",
    tags: ["Technology", "Distributed Systems"],
    match: 98,
    pages: 616,
    isbn: "9781449373320",
    trending: true,
    summary: "A comprehensive guide to the architecture of modern data systems, covering replication, partitioning, batch processing, and stream processing.",
    shortSummary: "The big ideas behind reliable, scalable, and maintainable modern data systems."
  },
  {
    id: 2,
    title: "Clean Code: A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    publisher: "Prentice Hall",
    category: "Technology",
    tags: ["Technology", "Software Engineering"],
    match: 94,
    pages: 464,
    isbn: "9780132350884",
    trending: true,
    summary: "Teaches developers how to distinguish good code from bad code and transform messy codebases into clean, readable software.",
    shortSummary: "Practical principles and patterns for writing readable, maintainable, and clean software."
  },
  {
    id: 3,
    title: "Atomic Habits",
    author: "James Clear",
    publisher: "Avery",
    category: "Self-Help",
    tags: ["Self-Help", "Productivity"],
    match: 91,
    pages: 320,
    isbn: "9780735211292",
    trending: true,
    summary: "Explains how tiny daily improvements compound into remarkable results through identity-based habit systems.",
    shortSummary: "An easy and proven framework for building good habits and breaking bad ones every day."
  },
  {
    id: 4,
    title: "Cosmos",
    author: "Carl Sagan",
    publisher: "Ballantine Books",
    category: "Science",
    tags: ["Science", "Astronomy"],
    match: 89,
    pages: 396,
    isbn: "9780345539434",
    trending: false,
    summary: "Traces fifteen billion years of cosmic evolution and the development of science, civilization, and space exploration.",
    shortSummary: "Fifteen billion years of cosmic evolution and human curiosity."
  },
  {
    id: 5,
    title: "Dune",
    author: "Frank Herbert",
    publisher: "Ace Books",
    category: "Fiction",
    tags: ["Fiction", "Sci-Fi Classic"],
    match: 87,
    pages: 688,
    isbn: "9780441172719",
    trending: false,
    summary: "Set on the desert planet Arrakis, this landmark science-fiction epic weaves politics, ecology, and human destiny.",
    shortSummary: "A landmark science-fiction epic of politics, ecology, and destiny."
  },
  {
    id: 6,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    publisher: "Farrar, Straus and Giroux",
    category: "Psychology",
    tags: ["Psychology", "Decision Making"],
    match: 86,
    pages: 499,
    isbn: "9780374533557",
    trending: false,
    summary: "Explores the two systems that drive how we think—fast, intuitive judgment versus slow, deliberate reasoning.",
    shortSummary: "Fast intuition versus slow reasoning: how we really think."
  },
  {
    id: 7,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt & David Thomas",
    publisher: "Addison-Wesley",
    category: "Technology",
    tags: ["Technology", "Software Engineering"],
    match: 85,
    pages: 352,
    isbn: "9780135957059",
    trending: false,
    summary: "Timeless tips and habits that help programmers think critically, automate boring work, and grow into craftspeople.",
    shortSummary: "Timeless habits for becoming a better programmer."
  },
  {
    id: 8,
    title: "Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow",
    author: "Aurélien Géron",
    publisher: "O'Reilly Media",
    category: "Technology",
    tags: ["Technology", "Machine Learning"],
    match: 84,
    pages: 850,
    isbn: "9781492032649",
    trending: false,
    summary: "A practical, code-first introduction to machine learning and deep learning using popular Python libraries.",
    shortSummary: "A practical, code-first introduction to machine learning."
  },
  {
    id: 9,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    publisher: "Harper",
    category: "History",
    tags: ["History", "Anthropology"],
    match: 83,
    pages: 443,
    isbn: "9780062316110",
    trending: false,
    summary: "Surveys the history of our species from the Stone Age to the modern era and asks what shaped human societies.",
    shortSummary: "The story of how humans came to dominate the planet."
  },
  {
    id: 10,
    title: "Deep Learning",
    author: "Goodfellow, Bengio & Courville",
    publisher: "MIT Press",
    category: "Technology",
    tags: ["Technology", "Deep Learning"],
    match: 82,
    pages: 775,
    isbn: "9780262035613",
    trending: false,
    summary: "The standard reference on neural networks, covering the mathematics, core algorithms, and research directions.",
    shortSummary: "The standard reference on modern neural networks."
  },
  {
    id: 11,
    title: "Deep Work",
    author: "Cal Newport",
    publisher: "Grand Central Publishing",
    category: "Self-Help",
    tags: ["Self-Help", "Focus"],
    match: 81,
    pages: 304,
    isbn: "9781455586691",
    trending: false,
    summary: "Argues that the ability to focus without distraction is a rare and valuable skill, and shows how to build it.",
    shortSummary: "Rules for focused success in a distracted world."
  },
  {
    id: 12,
    title: "The Selfish Gene",
    author: "Richard Dawkins",
    publisher: "Oxford University Press",
    category: "Science",
    tags: ["Science", "Biology"],
    match: 80,
    pages: 360,
    isbn: "9780198788607",
    trending: false,
    summary: "A classic that explains evolution from the gene's point of view and popularised the idea of the meme.",
    shortSummary: "Evolution explained from the gene's point of view."
  },
  {
    id: 13,
    title: "Introduction to Algorithms",
    author: "Cormen, Leiserson, Rivest & Stein",
    publisher: "MIT Press",
    category: "Technology",
    tags: ["Technology", "Algorithms"],
    match: 79,
    pages: 1312,
    isbn: "9780262046305",
    trending: false,
    summary: "The definitive textbook on algorithms, covering data structures, graph algorithms, dynamic programming and analysis.",
    shortSummary: "The definitive textbook on algorithms and data structures."
  },
  {
    id: 14,
    title: "Code Complete",
    author: "Steve McConnell",
    publisher: "Microsoft Press",
    category: "Technology",
    tags: ["Technology", "Software Engineering"],
    match: 78,
    pages: 960,
    isbn: "9780735619678",
    trending: false,
    summary: "A practical handbook of software construction with research-backed techniques for designing, coding and testing.",
    shortSummary: "A practical handbook of software construction."
  },
  {
    id: 15,
    title: "Refactoring",
    author: "Martin Fowler",
    publisher: "Addison-Wesley",
    category: "Technology",
    tags: ["Technology", "Software Engineering"],
    match: 77,
    pages: 448,
    isbn: "9780134757599",
    trending: false,
    summary: "Shows how to improve the design of existing code safely through a catalog of small, behavior-preserving changes.",
    shortSummary: "Improving the design of existing code, safely."
  },
  {
    id: 16,
    title: "Design Patterns",
    author: "Gamma, Helm, Johnson & Vlissides",
    publisher: "Addison-Wesley",
    category: "Technology",
    tags: ["Technology", "Software Design"],
    match: 76,
    pages: 416,
    isbn: "9780201633610",
    trending: false,
    summary: "The classic catalog of 23 reusable object-oriented design patterns by the Gang of Four.",
    shortSummary: "The classic catalog of reusable software design patterns."
  },
  {
    id: 17,
    title: "The Mythical Man-Month",
    author: "Frederick P. Brooks Jr.",
    publisher: "Addison-Wesley",
    category: "Technology",
    tags: ["Technology", "Project Management"],
    match: 75,
    pages: 336,
    isbn: "9780201835953",
    trending: false,
    summary: "Essays on software project management that explain why adding people to a late project makes it later.",
    shortSummary: "Timeless lessons on managing software projects."
  },
  {
    id: 18,
    title: "Python Crash Course",
    author: "Eric Matthes",
    publisher: "No Starch Press",
    category: "Technology",
    tags: ["Technology", "Python"],
    match: 74,
    pages: 544,
    isbn: "9781593279288",
    trending: false,
    summary: "A hands-on, project-based introduction to Python programming for complete beginners.",
    shortSummary: "A hands-on introduction to Python programming."
  },
  {
    id: 19,
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    publisher: "No Starch Press",
    category: "Technology",
    tags: ["Technology", "JavaScript"],
    match: 73,
    pages: 472,
    isbn: "9781593279509",
    trending: false,
    summary: "A modern introduction to JavaScript, programming and the wonders of the digital world.",
    shortSummary: "A modern introduction to JavaScript and programming."
  },
  {
    id: 20,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    publisher: "Bantam",
    category: "Science",
    tags: ["Science", "Physics"],
    match: 72,
    pages: 256,
    isbn: "9780553380163",
    trending: false,
    summary: "Explains black holes, the Big Bang and the nature of time in language anyone can follow.",
    shortSummary: "From the Big Bang to black holes, explained simply."
  },
  {
    id: 21,
    title: "Astrophysics for People in a Hurry",
    author: "Neil deGrasse Tyson",
    publisher: "W. W. Norton",
    category: "Science",
    tags: ["Science", "Astronomy"],
    match: 71,
    pages: 224,
    isbn: "9780393609394",
    trending: false,
    summary: "A fast and fun tour of the universe, from dark matter to the cosmic scale of everything.",
    shortSummary: "The universe explained in a quick, readable tour."
  },
  {
    id: 22,
    title: "Guns, Germs, and Steel",
    author: "Jared Diamond",
    publisher: "W. W. Norton",
    category: "History",
    tags: ["History", "Anthropology"],
    match: 70,
    pages: 528,
    isbn: "9780393317558",
    trending: false,
    summary: "Explores why some civilizations came to dominate others, tracing the role of geography, agriculture and disease.",
    shortSummary: "Why some societies came to dominate others."
  },
  {
    id: 23,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    publisher: "Penguin Classics",
    category: "Fiction",
    tags: ["Fiction", "Classic"],
    match: 69,
    pages: 432,
    isbn: "9780141439518",
    trending: false,
    summary: "Elizabeth Bennet and Mr Darcy navigate manners, money and misjudgment in Regency England.",
    shortSummary: "A witty classic of manners, love and misjudgment."
  },
  {
    id: 24,
    title: "1984",
    author: "George Orwell",
    publisher: "Signet Classics",
    category: "Fiction",
    tags: ["Fiction", "Dystopian"],
    match: 68,
    pages: 328,
    isbn: "9780451524935",
    trending: false,
    summary: "A chilling dystopia about surveillance, propaganda and the loss of truth under a totalitarian regime.",
    shortSummary: "A chilling dystopia about surveillance and truth."
  },
  {
    id: 25,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    publisher: "Harper Perennial",
    category: "Fiction",
    tags: ["Fiction", "Classic"],
    match: 67,
    pages: 336,
    isbn: "9780061120084",
    trending: false,
    summary: "A young girl in the American South learns about justice and prejudice through her father's courtroom defense.",
    shortSummary: "A powerful story of justice and compassion."
  },
  {
    id: 26,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    publisher: "Scribner",
    category: "Fiction",
    tags: ["Fiction", "Classic"],
    match: 66,
    pages: 208,
    isbn: "9780743273565",
    trending: false,
    summary: "Jay Gatsby's pursuit of the American Dream in the Jazz Age ends in glamour, obsession and tragedy.",
    shortSummary: "The Jazz Age, the American Dream and its cost."
  },
  {
    id: 27,
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    publisher: "Mariner Books",
    category: "Fiction",
    tags: ["Fiction", "Fantasy"],
    match: 65,
    pages: 320,
    isbn: "9780547928227",
    trending: false,
    summary: "Bilbo Baggins leaves his quiet home for an unexpected adventure with dwarves, a wizard and a dragon.",
    shortSummary: "Bilbo's unexpected journey to the Lonely Mountain."
  },
  {
    id: 28,
    title: "The Alchemist",
    author: "Paulo Coelho",
    publisher: "HarperOne",
    category: "Fiction",
    tags: ["Fiction", "Inspirational"],
    match: 64,
    pages: 208,
    isbn: "9780062315007",
    trending: false,
    summary: "A shepherd boy travels from Spain to Egypt in search of treasure and discovers his personal legend.",
    shortSummary: "A shepherd's journey to follow his dreams."
  },
  {
    id: 29,
    title: "The Power of Habit",
    author: "Charles Duhigg",
    publisher: "Random House",
    category: "Psychology",
    tags: ["Psychology", "Habits"],
    match: 63,
    pages: 416,
    isbn: "9780812981605",
    trending: false,
    summary: "Explains the science of habit formation and how companies and individuals can change routines.",
    shortSummary: "Why we do what we do, and how to change it."
  },
  {
    id: 30,
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    publisher: "Beacon Press",
    category: "Psychology",
    tags: ["Psychology", "Philosophy"],
    match: 62,
    pages: 184,
    isbn: "9780807014295",
    trending: false,
    summary: "A psychiatrist's account of surviving the Holocaust and the search for purpose in suffering.",
    shortSummary: "Finding purpose even in the hardest circumstances."
  },
  {
    id: 31,
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    publisher: "Plata Publishing",
    category: "Self-Help",
    tags: ["Self-Help", "Finance"],
    match: 61,
    pages: 336,
    isbn: "9781612680194",
    trending: false,
    summary: "Contrasts two views of money and argues for financial education and building assets.",
    shortSummary: "What the rich teach their kids about money."
  },
  {
    id: 32,
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    publisher: "Tarcher Perigee",
    category: "Self-Help",
    tags: ["Self-Help", "Success"],
    match: 60,
    pages: 320,
    isbn: "9781585424337",
    trending: false,
    summary: "A classic of the success genre built on principles drawn from the habits of hundreds of achievers.",
    shortSummary: "Classic principles of personal achievement."
  }
];

function getRoot() {
  return document.body.dataset.root || "";
}

function pageUrl(name, hash) {
  var url = name === "index"
    ? getRoot() + "index.html"
    : getRoot() + "pages/html/" + name + ".html";
  return hash ? url + "#" + hash : url;
}

function createEl(tag, className, text) {
  var element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function createLink(href, className, text) {
  var a = createEl("a", className, text);
  a.href = href;
  return a;
}

function createCoverImage(book) {
  var img = createEl("img", "real-book-cover lazy-img");
  img.src = getRoot() + "assets/images/placeholder.svg";
  img.dataset.src = getRoot() + "assets/images/" + book.isbn + ".jpg";
  img.dataset.isbn = book.isbn;
  img.alt = book.title + " Book Cover";
  return img;
}

var navItems = [
  { page: "index", label: "Home" },
  { page: "discover", label: "Discover" },
  { page: "shelf", label: "My Shelf" },
  { page: "study-hub", label: "Study Hub" },
  { page: "forms", label: "Forms" },
  { page: "login", label: "Login" }
];

var footerColumns = [
  {
    heading: "Library",
    links: [
      { label: "Home", page: "index" },
      { label: "Discover Books", page: "discover" },
      { label: "My Reading Shelf", page: "shelf" },
      { label: "Validation Forms", page: "forms" }
    ]
  },
  {
    heading: "AI Tools",
    links: [
      { label: "AI Library Assistant", page: "study-hub", hash: "assistant" },
      { label: "AI Quiz Maker", page: "study-hub", hash: "quiz" },
      { label: "Vocabulary Dictionary", page: "study-hub", hash: "dictionary" }
    ]
  },
  {
    heading: "Member Access",
    links: [
      { label: "Login & Sign Up", page: "login" },
      { label: "Featured Study Paths", page: "discover" }
    ]
  }
];

function createBrandLogo() {
  var logo = createLink(pageUrl("index"), "brand-logo");
  logo.appendChild(createEl("span", "logo-badge-icon", "📚"));

  var text = createEl("span", "logo-text", "Smart");
  text.appendChild(createEl("span", "highlight", "AI"));
  text.appendChild(document.createTextNode(" Library"));
  logo.appendChild(text);
  return logo;
}

function buildNavbar() {
  var currentPage = document.body.dataset.page;

  var header = createEl("header", "navbar");
  var container = createEl("div", "nav-container");
  container.appendChild(createBrandLogo());

  var toggle = createEl("button", "nav-toggle");
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Toggle navigation menu");
  toggle.setAttribute("aria-expanded", "false");

  for (var i = 0; i < 3; i++) {
    toggle.appendChild(createEl("span", "bar"));
  }

  container.appendChild(toggle);

  var nav = createEl("nav", "nav-links");

  navItems.forEach(function (item) {
    var link = createLink(pageUrl(item.page), "nav-link", item.label);

    if (item.page === currentPage) {
      link.classList.add("active");
    }

    nav.appendChild(link);
  });

  container.appendChild(nav);
  header.appendChild(container);

  toggle.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("open");
    toggle.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", function (e) {
    if (e.target.classList.contains("nav-link")) {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  return header;
}

function buildFooter() {
  var footer = createEl("footer", "footer");
  var container = createEl("div", "footer-container");

  var brand = createEl("div", "footer-brand");
  brand.appendChild(createBrandLogo());

  brand.appendChild(createEl("p", "footer-desc",
    "AI-powered book discovery that matches you with the right book for your learning goals and reading interests."));

  brand.appendChild(createEl("span", "footer-pill", "✨ Smart Reading Companion"));

  container.appendChild(brand);

  footerColumns.forEach(function (column) {
    var col = createEl("div", "footer-col");
    col.appendChild(createEl("h4", "", column.heading));

    var list = createEl("ul", "footer-links");

    column.links.forEach(function (item) {
      var li = createEl("li");
      li.appendChild(createLink(pageUrl(item.page, item.hash), "", "› " + item.label));
      list.appendChild(li);
    });

    col.appendChild(list);
    container.appendChild(col);
  });

  footer.appendChild(container);

  var bottom = createEl("div", "footer-bottom");
  bottom.appendChild(createEl("p", "", "© 2026 SmartAI Library. All rights reserved."));

  var bottomLinks = createEl("div", "footer-bottom-links");
  bottomLinks.appendChild(createLink(pageUrl("discover"), "", "Catalog"));
  bottomLinks.appendChild(createLink(pageUrl("study-hub"), "", "AI Help"));
  bottomLinks.appendChild(createLink(pageUrl("login"), "", "Account"));

  bottom.appendChild(bottomLinks);
  footer.appendChild(bottom);

  return footer;
}

function lazyLoadImages() {
  var images = document.querySelectorAll("img[data-src]");

  images.forEach(function (img) {
    var rect = img.getBoundingClientRect();
    var isVisible = rect.top < window.innerHeight + 150 && rect.bottom > -150;

    if (isVisible) {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  document.body.insertBefore(buildNavbar(), document.body.firstChild);
  document.body.appendChild(buildFooter());

  window.addEventListener("scroll", lazyLoadImages);
  window.addEventListener("resize", lazyLoadImages);

  document.addEventListener("load", function (e) {
    if (e.target.classList && e.target.classList.contains("lazy-img") && !e.target.dataset.src) {
      if (e.target.src.indexOf("placeholder.svg") === -1) {
        e.target.classList.add("loaded");
      }
    }
  }, true);

  document.addEventListener("error", function (e) {
    var img = e.target;

    if (!img.classList || !img.classList.contains("lazy-img")) {
      return;
    }

    if (img.src.indexOf("placeholder.svg") !== -1) {
      return;
    }

    if (img.src.indexOf("openlibrary.org") === -1) {
      img.src = "https://covers.openlibrary.org/b/isbn/" + img.dataset.isbn + "-L.jpg?default=false";
    } else {
      img.src = getRoot() + "assets/images/placeholder.svg";
      img.classList.add("loaded");
    }
  }, true);

  lazyLoadImages();
});