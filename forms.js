

var formProjects = [
  { member: "028 – Shahzaib", title: "Library Membership Registration", file: "028_Shahzaib.html",
    text: "Name, email and phone regex checks, age range, plan dropdown, format radio, interests checkboxes and terms." },
  { member: "063 – Fahim", title: "Book Request Form", file: "063_Fahim.html",
    text: "Student ID, email and ISBN regex checks, copies range, category dropdown and urgency radio buttons." },
  { member: "056 – Maisam", title: "Book Review Form", file: "056_Maisam.html",
    text: "Username and email regex checks, rating range, book dropdown, recommend radio and review length counter." }
];

document.addEventListener("DOMContentLoaded", function () {
  var grid = document.getElementById("forms-grid");

  formProjects.forEach(function (project) {
    var card = createEl("article", "form-card");
    card.appendChild(createEl("span", "member", project.member));
    card.appendChild(createEl("h3", "", project.title));
    card.appendChild(createEl("p", "", project.text));
    /* formValidation/ sits at the project root, so use the root path */
    card.appendChild(createLink(getRoot() + "formValidation/" + project.file, "btn btn-sm btn-primary", "Open Form →"));
    grid.appendChild(card);
  });
});
