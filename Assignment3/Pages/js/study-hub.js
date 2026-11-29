/* =========================================================
   study-hub.js - scripts for pages/html/study-hub.html
   Builds the vocabulary dictionary from an array of objects.
   ========================================================= */

var dictionary = [
  { word: "Resilient", pos: "adjective", meaning: "Able to withstand or recover quickly from difficult conditions.", example: "A resilient reader persists through dense technical chapters." },
  { word: "Concise", pos: "adjective", meaning: "Giving a lot of information clearly and in a few words; brief but comprehensive.", example: "Her chapter summary was concise and easy to follow." },
  { word: "Ambiguous", pos: "adjective", meaning: "Open to more than one interpretation; not having one obvious meaning.", example: "The novel's ending was intentionally ambiguous." },
  { word: "Pragmatic", pos: "adjective", meaning: "Dealing with things sensibly and realistically in a way that is based on practical considerations.", example: "The author takes a pragmatic approach to software architecture." },
  { word: "Empirical", pos: "adjective", meaning: "Based on, concerned with, or verifiable by observation or experience rather than theory alone.", example: "The study provides empirical evidence for spaced repetition." }
];

document.addEventListener("DOMContentLoaded", function () {
  var list = document.getElementById("dict-list");

  dictionary.forEach(function (entry, index) {
    var details = createEl("details", "dict-entry");
    if (index === 0) {
      details.open = true;   // first entry starts expanded
    }

    var summary = createEl("summary", "dict-word", entry.word + " ");
    summary.appendChild(createEl("span", "dict-pos", "(" + entry.pos + ")"));
    details.appendChild(summary);

    var meaning = createEl("p", "dict-meaning", entry.meaning + " ");
    meaning.appendChild(createEl("em", "", "Example: " + entry.example));
    details.appendChild(meaning);

    list.appendChild(details);
  });
});
