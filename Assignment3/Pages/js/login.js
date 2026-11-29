

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("signup-form");
  var pass = document.getElementById("signup-pass");
  var confirm = document.getElementById("signup-confirm");

  form.addEventListener("submit", function (e) {
    if (pass.value !== confirm.value) {
      e.preventDefault();   // stop the form from being sent
      confirm.focus();
      alert("Passwords do not match. Please re-enter them.");
    }
  });
});
