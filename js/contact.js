document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const result = document.getElementById("form-result");
  if (!form || !result) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    result.classList.remove("form-result--error", "form-result--success");
    if (!form.checkValidity()) {
      form.reportValidity();
      result.textContent = "Please complete each field with a valid email address.";
      result.classList.add("form-result--error");
      return;
    }

    result.textContent = "The form passed local validation only. No message was sent or stored.";
    result.classList.add("form-result--success");
    form.reset();
  });
});
