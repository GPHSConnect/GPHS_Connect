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

async function checkForNewAnnouncement() {
  try {
    const response = await fetch(`announcements.html?check=${Date.now()}`, {
      cache: "no-store",
    });
    if (!response.ok) {
      return;
    }

    const documentText = await response.text();
    const announcementPage = new DOMParser().parseFromString(documentText, "text/html");
    const latestAnnouncement = announcementPage.querySelector(".notice-item");
    const title = latestAnnouncement?.querySelector("h2")?.textContent?.trim();
    const date = latestAnnouncement?.querySelector(".date")?.textContent?.trim();

    if (!title || !date) {
      return;
    }

    const announcementId = `${date}|${title}`;
    const storageKey = "gphs-connect-latest-announcement";
    if (localStorage.getItem(storageKey) === announcementId) {
      return;
    }

    const alert = document.createElement("aside");
    alert.className = "announcement-alert";
    alert.setAttribute("role", "alertdialog");
    alert.setAttribute("aria-labelledby", "announcement-alert-title");
    alert.innerHTML = `
      <button class="announcement-alert-close" type="button" aria-label="Close announcement notification">&times;</button>
      <p class="eyebrow">New Announcement</p>
      <strong id="announcement-alert-title">${title}</strong>
      <span>${date}</span>
      <a href="announcements.html">View Announcement</a>
    `;

    const dismiss = () => {
      localStorage.setItem(storageKey, announcementId);
      alert.remove();
    };

    alert.querySelector(".announcement-alert-close").addEventListener("click", dismiss);
    alert.querySelector("a").addEventListener("click", () => {
      localStorage.setItem(storageKey, announcementId);
    });
    document.body.append(alert);
  } catch (error) {
    // The app remains usable if announcements cannot be checked offline.
  }
}

checkForNewAnnouncement();
