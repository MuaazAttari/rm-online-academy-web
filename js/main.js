// RM Online Academy interactions
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const trialForm = document.querySelector("#trialForm");
if (trialForm) {
  trialForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!trialForm.reportValidity()) return;

    const data = new FormData(trialForm);
    
const country = data.get("country") || "Not specified";
const selectedTimezone = data.get("timezone");

const timezoneMap = {
  "Pakistan": "Asia/Karachi",
  "United Kingdom": "Europe/London",
  "USA": "America/New_York",
  "United States": "America/New_York",
  "Canada": "America/Toronto",
  "Australia": "Australia/Sydney",
  "UAE": "Asia/Dubai",
  "Saudi Arabia": "Asia/Riyadh",
  "India": "Asia/Kolkata"
};

const timezone = selectedTimezone || timezoneMap[country];

const timezoneLabel = timezone
  ? new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      timeZoneName: "long"
    }).formatToParts(new Date())
      .find(part => part.type === "timeZoneName").value
  : "Time zone not specified";

const message = [
  "السلام علیکم!",
  "",
  "I am interested in joining RM Online Academy and would like to book a free trial class.",
  "",
  "Student Details:",
  "",
  `Name: ${data.get("studentName")}`,
  `Age Group: ${data.get("studentAge")}`,
  `Course: ${data.get("course")}`,
  `Preferred Language: ${data.get("language")}`,
  `Class Type: ${data.get("format")}`,
  `Country: ${country}`,
  `Preferred Time: ${data.get("schedule") || "Flexible"}`,
  `Time Zone: ${timezoneLabel}`,
  `Additional Information: ${data.get("message") || "None"}`,
  "",
  "Kindly let me know the available schedule and the next steps for booking my free trial class.",
  "",
  "جزاک اللہ خیراً!"
].join("\n");


    const whatsappUrl = `https://wa.me/923283701291?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}
