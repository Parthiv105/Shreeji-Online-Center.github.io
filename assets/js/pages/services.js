"use strict";

import { escapeHtml, renderCta, renderHero, startPage } from "../shared.js";

function renderServiceDirectory(page, site) {
    var filters = page.filters
        .map(function (item, index) {
            return (
                '<button class="filter-button" type="button" data-filter="' +
                escapeHtml(item.value) +
                '" aria-pressed="' +
                (index === 0 ? "true" : "false") +
                '">' +
                escapeHtml(item.label) +
                "</button>"
            );
        })
        .join("");
    var cards = site.services
        .map(function (service) {
            return (
                '<article class="service-card" data-category="' +
                escapeHtml(service.category) +
                '" data-search="' +
                escapeHtml(service.search) +
                '"><span class="service-number">' +
                escapeHtml(service.number) +
                '</span><span class="service-kind">' +
                escapeHtml(service.category.toUpperCase()) +
                "</span><h2>" +
                escapeHtml(service.title) +
                "</h2><p>" +
                escapeHtml(service.description) +
                '</p><a class="text-link" href="' +
                escapeHtml(service.href) +
                '">Details <span aria-hidden="true">→</span></a></article>'
            );
        })
        .join("");
    var note = page.note.replace("Call", "Call " + site.contact.phoneDisplay);
    return (
        renderHero(page.hero, site, false) +
        '<section class="section shell directory-section"><search class="service-search"><form action="services.html" method="get" data-service-search>' +
        "<label for=\"service-query\">" +
        escapeHtml(page.search.label) +
        '</label><div class="search-control"><span aria-hidden="true">⌕</span>' +
        '<input id="service-query" name="q" type="search" placeholder="' +
        escapeHtml(page.search.placeholder) +
        '" autocomplete="off"><button type="submit">' +
        escapeHtml(page.search.button) +
        "</button></div></form></search>" +
        '<div class="filter-row" role="group" aria-label="Filter by service type">' +
        filters +
        "</div>" +
        '<p class="result-count" data-result-count aria-live="polite"></p><div class="service-grid" data-service-grid>' +
        cards +
        '</div><p class="empty-state" data-empty-state hidden>' +
        escapeHtml(page.empty) +
        ' <a href="services.html">View all services</a>.</p>' +
        '<p class="directory-note">' +
        escapeHtml(note) +
        "</p></section>" +
        renderCta(page.cta, site)
    );
}

startPage(renderServiceDirectory);
