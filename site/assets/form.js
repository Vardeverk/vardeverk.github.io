/* Contact form enhancement. Without JavaScript the form posts to Formspree
   and the visitor lands on Formspree's confirmation page. With JavaScript,
   error messages appear as words next to the field, the message is sent in
   the background, and the confirmation sentence appears in place. If the
   background request fails, the form falls back to a normal submission. */
(function () {
  "use strict";
  var form = document.querySelector("form[data-contact-form]");
  if (!form) { return; }

  var button = form.querySelector("button[type=submit]");
  var fields = form.querySelectorAll("input[required], textarea[required]");
  var messages = {
    name: form.getAttribute("data-msg-name"),
    email: form.getAttribute("data-msg-email"),
    message: form.getAttribute("data-msg-message")
  };

  function errorNode(field) {
    return document.getElementById(field.id + "-error");
  }
  function showError(field) {
    var node = errorNode(field);
    if (node) { node.textContent = messages[field.name] || ""; }
    field.setAttribute("aria-invalid", "true");
  }
  function clearError(field) {
    var node = errorNode(field);
    if (node) { node.textContent = ""; }
    field.removeAttribute("aria-invalid");
  }

  /* The browser validates before the submit event, so the first invalid field
     takes focus here; one field per validation pass. */
  var focusedThisPass = false;
  for (var i = 0; i < fields.length; i++) {
    (function (field) {
      field.addEventListener("invalid", function (event) {
        event.preventDefault();
        showError(field);
        if (!focusedThisPass) {
          focusedThisPass = true;
          field.focus();
          setTimeout(function () { focusedThisPass = false; }, 0);
        }
      });
      field.addEventListener("input", function () {
        if (field.validity.valid) { clearError(field); }
      });
    })(fields[i]);
  }

  form.addEventListener("submit", function (event) {
    if (!form.checkValidity()) {
      event.preventDefault();
      return;
    }
    if (!window.fetch || !window.FormData) { return; }
    event.preventDefault();

    var idle = button.textContent;
    button.disabled = true;
    button.textContent = form.getAttribute("data-msg-sending") || idle;

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    }).then(function (response) {
      if (!response.ok) { throw new Error("Request failed"); }
      var sent = document.createElement("p");
      sent.className = "form-sent";
      sent.setAttribute("role", "status");
      sent.setAttribute("tabindex", "-1");
      sent.textContent = form.getAttribute("data-msg-sent") || "";
      form.parentNode.insertBefore(sent, form);
      form.parentNode.removeChild(form);
      sent.focus();
    }).catch(function () {
      button.disabled = false;
      button.textContent = idle;
      form.submit();
    });
  });
})();
