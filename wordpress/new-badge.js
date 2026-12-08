/* UJC NEW badge + newsletter list. Paste into Avada > Options > Advanced > Code Fields > "Space before </body>",
   wrapped in <script> ... </script>. Or use the free WPCode plugin: Add Snippet > JavaScript > Site Wide Footer. */
document.addEventListener("DOMContentLoaded", function () {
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
  }

  var empty = document.getElementById("newsletter-empty");
  if (empty && items.length) empty.classList.add("is-hidden");
}

});
