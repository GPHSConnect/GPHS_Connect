const forms = document.querySelectorAll("form");
const requestFormLink = document.querySelector(".request-form-link");

if (requestFormLink) {
  requestFormLink.addEventListener("click", (event) => {
    const formUrl = requestFormLink.dataset.formUrl;
    if (!formUrl) {
      event.preventDefault();
      const panel = requestFormLink.closest(".request-panel");
      const existingNotice = panel.querySelector(".form-notice");
      if (existingNotice) {
        existingNotice.remove();
      }

      const notice = document.createElement("p");
      notice.className = "form-notice";
      notice.textContent =
        "The official Google Form upload link has not been added yet. Once the form is created, this button will open it for parents.";
      panel.append(notice);
      return;
    }

    requestFormLink.href = formUrl;
  });
}

forms.forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const existingNotice = form.querySelector(".form-notice");
    if (existingNotice) {
      existingNotice.remove();
    }

    const notice = document.createElement("p");
    notice.className = "form-notice";

    notice.textContent =
      "Thank you. This demo has captured the form action. The next step is connecting it to the school's email or database.";
    form.append(notice);
    form.reset();
  });
});
