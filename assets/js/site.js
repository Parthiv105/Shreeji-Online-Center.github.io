"use strict";

document.addEventListener("DOMContentLoaded", function () {
  var currentYear = document.querySelector("[data-year]");
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());

  var queryInput = document.querySelector("#service-query");
  var serviceCards = Array.prototype.slice.call(document.querySelectorAll("[data-service-grid] [data-category]"));
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));

  if (queryInput && serviceCards.length) {
    var count = document.querySelector("[data-result-count]");
    var emptyState = document.querySelector("[data-empty-state]");
    var activeFilter = "all";

    function updateServices() {
      var query = queryInput.value.trim().toLocaleLowerCase();
      var visible = 0;
      serviceCards.forEach(function (card) {
        var matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
        var searchable = (card.textContent + " " + (card.dataset.search || "")).toLocaleLowerCase();
        var matchesQuery = !query || searchable.indexOf(query) !== -1;
        var show = matchesCategory && matchesQuery;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (count) count.textContent = "Showing " + visible + " of " + serviceCards.length + " services";
      if (emptyState) emptyState.hidden = visible !== 0;
    }

    var params = new URLSearchParams(window.location.search);
    queryInput.value = params.get("q") || "";
    queryInput.addEventListener("input", updateServices);
    var searchForm = queryInput.form;
    if (searchForm) {
      searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        updateServices();
      });
    }
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.dataset.filter || "all";
        filterButtons.forEach(function (item) {
          item.setAttribute("aria-pressed", String(item === button));
        });
        updateServices();
      });
    });
    updateServices();
  }

  var hoursMessage = document.querySelector("[data-hours-message]");
  if (hoursMessage && typeof Intl !== "undefined" && Intl.DateTimeFormat) {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23"
    }).formatToParts(new Date());
    var values = {};
    parts.forEach(function (part) { values[part.type] = part.value; });
    var weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var day = weekdays.indexOf(values.weekday);
    var minutes = Number(values.hour) * 60 + Number(values.minute);
    var openDay = day > 0 && day < 7;
    var openNow = openDay && minutes >= 480 && minutes < 1200;
    var status = openNow ? "Open now · closes at 8:00 PM" :
      (openDay && minutes < 480 ? "Closed · opens today at 8:00 AM" :
        (day === 6 || (day === 0 && minutes >= 1200) ? "Closed · opens Monday at 8:00 AM" :
          (day === 0 ? "Closed · opens Monday at 8:00 AM" : "Closed · opens tomorrow at 8:00 AM")));
    hoursMessage.textContent = status;
    var statusDot = document.querySelector("[data-open-status]");
    if (statusDot) {
      statusDot.classList.add(openNow ? "is-open" : "is-closed");
      statusDot.setAttribute("aria-label", openNow ? "Open now" : "Closed now");
    }
    var todayRow = document.querySelector('.hours-table [data-day="' + day + '"]');
    if (todayRow) todayRow.setAttribute("aria-current", "date");
  }
});
