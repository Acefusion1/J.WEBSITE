// ===== Mobile menu =====
var toggle = document.querySelector(".nav-toggle");
var nav = document.getElementById("site-nav");

function closeMenu() {
  nav.classList.remove("open");
  document.body.classList.remove("menu-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open menu");
}

toggle.addEventListener("click", function () {
  var isOpen = nav.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  toggle.setAttribute("aria-expanded", isOpen);
  toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// ===== Life cycle dropdown =====
var dropdown = document.querySelector(".nav-dropdown");
var dropdownButton = document.querySelector(".dropdown-toggle");

function setDropdown(isOpen) {
  dropdown.classList.toggle("open", isOpen);
  dropdownButton.setAttribute("aria-expanded", isOpen);
}

// On a computer, also open it when the mouse hovers over it
var canHover = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1181px)");

dropdownButton.addEventListener("click", function () {
  // With a mouse the hover already opened it, so a click keeps it open
  if (canHover.matches) setDropdown(true);
  else setDropdown(!dropdown.classList.contains("open"));
});
dropdown.addEventListener("mouseenter", function () { if (canHover.matches) setDropdown(true); });
dropdown.addEventListener("mouseleave", function () { if (canHover.matches) setDropdown(false); });

// Close menu and dropdown when tapping outside, or pressing Escape
document.addEventListener("click", function (e) {
  if (!nav.contains(e.target) && !toggle.contains(e.target)) closeMenu();
  if (!dropdown.contains(e.target)) setDropdown(false);
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeMenu();
    setDropdown(false);
  }
});

// ===== NEW badges =====
// Give any link, menu item or heading the class "new-until-YYYY-MM-DD" and it shows a NEW badge
// until the end of that date, then hides by itself. The class "is-new" shows it until you remove it.
// (Same code works in WordPress: add the class in the menu item's or block's "CSS class" field.)
function todayKey() {
  var d = new Date();
  return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
}
var dated = document.querySelectorAll('[class*="new-until-"]');
for (var n = 0; n < dated.length; n++) {
  var match = dated[n].className.match(/new-until-(\d{4}-\d{2}-\d{2})/);
  if (match && todayKey() <= match[1]) dated[n].classList.add("is-new");
}

// ===== Newsletter archive (newsletter page only) =====
// Sorts the list newest first, shows the newest under "Latest newsletter",
// and marks anything published in the last 14 days as NEW.
var newsletterList = document.querySelector(".newsletter-list");
if (newsletterList) {
  var DAYS_NEW = 14;
  var items = [];
  var lis = newsletterList.querySelectorAll("li");
  for (var k = 0; k < lis.length; k++) {
    var time = lis[k].querySelector("time[datetime]");
    if (time) items.push({ el: lis[k], date: time.getAttribute("datetime").slice(0, 10) });
  }

  items.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  for (var s = 0; s < items.length; s++) {
    newsletterList.appendChild(items[s].el);
    var ageDays = (new Date(todayKey()) - new Date(items[s].date)) / 86400000;
    if (ageDays >= 0 && ageDays < DAYS_NEW) items[s].el.classList.add("is-new");
  }

  var latest = document.getElementById("latest-newsletter");
  if (latest && items.length) {
    var newest = items[0].el;
    var feature = document.createElement("article");
    feature.className = "newsletter-feature" + (newest.classList.contains("is-new") ? " is-new" : "");
    var info = document.createElement("div");
    info.appendChild(newest.querySelector("time").cloneNode(true));
    var title = newest.querySelector("h3").cloneNode(true);
    if (feature.classList.contains("is-new")) title.classList.add("is-new");
    info.appendChild(title);
    feature.appendChild(info);
    var link = newest.querySelector("a");
    if (link) feature.appendChild(link.cloneNode(true));
    latest.innerHTML = "";
    latest.appendChild(feature);

    // A PDF opens right on the page, so people can read it without downloading
    if (link && /\.pdf($|\?)/i.test(link.getAttribute("href"))) {
      var viewer = document.createElement("iframe");
      viewer.className = "newsletter-embed";
      viewer.src = link.getAttribute("href");
      viewer.title = "This week's newsletter";
      viewer.loading = "lazy";
      latest.appendChild(viewer);
    }

    // The newest one is shown above, so the list underneath is just the past issues
    newest.classList.add("is-latest");
  }

  var empty = document.getElementById("newsletter-empty");
  if (empty && items.length > 1) empty.classList.add("is-hidden");
}

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Gallery lightbox (gallery page only) =====
var lightbox = document.getElementById("lightbox");
if (lightbox) {
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var galleryButtons = document.querySelectorAll(".gallery-open");

  for (var g = 0; g < galleryButtons.length; g++) {
    galleryButtons[g].addEventListener("click", function () {
      // Don't open a lightbox for a photo that hasn't been added yet
      if (this.closest(".gallery-item").classList.contains("is-missing")) return;
      lightboxImg.src = this.getAttribute("data-src");
      lightboxImg.alt = this.getAttribute("data-caption");
      lightboxCaption.textContent = this.getAttribute("data-caption");
      lightbox.showModal();
    });
  }

  lightbox.querySelector(".lightbox-close").addEventListener("click", function () { lightbox.close(); });
  // Close when tapping the dark background
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.close(); });
}

// ===== Live Shabbat times from Hebcal (home page only) =====
var card = document.getElementById("shabbat-card");
if (card) {
  // Coordinates for Izinga Ridge, Umhlanga
  var hebcalUrl = "https://www.hebcal.com/shabbat?cfg=json&latitude=-29.7286&longitude=31.0719&tzid=Africa/Johannesburg&M=on&b=18&leyning=off";

  var formatTime = function (isoString) {
    return new Date(isoString).toLocaleTimeString("en-ZA", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Africa/Johannesburg" });
  };
  var formatDate = function (isoString) {
    return new Date(isoString).toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long", timeZone: "Africa/Johannesburg" });
  };

  fetch(hebcalUrl)
    .then(function (response) { return response.json(); })
    .then(function (data) {
      var candles = null;
      var havdalah = null;
      var parsha = null;

      for (var i = 0; i < data.items.length; i++) {
        var item = data.items[i];
        if (item.category === "candles" && !candles) candles = item;
        if (item.category === "havdalah" && !havdalah) havdalah = item;
        if (item.category === "parashat" && !parsha) parsha = item;
      }

      if (parsha) {
        document.getElementById("parsha").textContent = parsha.title;
        document.getElementById("hebdate").textContent = parsha.hebrew;
      } else {
        document.getElementById("parsha").textContent = "Shabbat Shalom";
      }

      document.getElementById("candles").textContent = candles ? formatTime(candles.date) : "--:--";
      var candlesMini = document.getElementById("candles-mini");
      if (candlesMini && candles) candlesMini.textContent = formatTime(candles.date);
      document.getElementById("havdalah").textContent = havdalah ? formatTime(havdalah.date) : "--:--";
      if (candles) {
        document.getElementById("shabbat-date").textContent = "Friday candle lighting: " + formatDate(candles.date);
      }
      card.classList.remove("is-loading");
    })
    .catch(function () {
      document.getElementById("parsha").textContent = "Shabbat Shalom";
      document.getElementById("candles").textContent = "--:--";
      document.getElementById("havdalah").textContent = "--:--";
      document.getElementById("shabbat-date").textContent = "Times couldn't load. Phone the office on 031 566 3227.";
      card.classList.remove("is-loading");
    });
}
