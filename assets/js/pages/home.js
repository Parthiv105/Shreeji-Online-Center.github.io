"use strict";

import {
    escapeHtml,
    phoneLink,
    renderButtons,
    renderHero,
    startPage,
} from "../shared.js";

function renderHome(page, site) {
    var trust = page.trust
        .map(function (item) {
            return (
                "<div><strong>" +
                escapeHtml(item.value) +
                "</strong><span>" +
                escapeHtml(item.label) +
                "</span></div>"
            );
        })
        .join("");
    var categories = page.categories
        .map(function (item) {
            return (
                '<a class="category-card category-' +
                escapeHtml(item.style) +
                '" href="' +
                escapeHtml(item.href) +
                '"><span class="category-icon" aria-hidden="true">' +
                escapeHtml(item.icon) +
                '</span><span class="category-label">' +
                escapeHtml(item.label) +
                "</span><h3>" +
                escapeHtml(item.title) +
                "</h3><p>" +
                escapeHtml(item.description) +
                '</p><span class="card-link">' +
                escapeHtml(item.linkLabel) +
                ' <span aria-hidden="true">↗</span></span></a>'
            );
        })
        .join("");
    var steps = page.process.steps
        .map(function (item, index) {
            return (
                "<li><span>" +
                String(index + 1).padStart(2, "0") +
                "</span><div><h3>" +
                escapeHtml(item.title) +
                "</h3><p>" +
                escapeHtml(item.description) +
                "</p></div></li>"
            );
        })
        .join("");
    var visitTitle = escapeHtml(page.visit.title).replaceAll(
        "&lt;br&gt;",
        "<br>",
    );
    return (
        renderHero(page.hero, site, true) +
        '<section class="trust-strip" aria-label="At a glance"><div class="shell trust-grid">' +
        trust +
        "</div></section>" +
        '<section class="section shell"><div class="section-heading"><div><p class="eyebrow">Find what you need</p>' +
        '<h2>Services for everyday tasks.</h2></div><a class="text-link" href="services.html">Browse every service <span aria-hidden="true">→</span></a></div>' +
        '<div class="category-grid">' +
        categories +
        "</div></section>" +
        '<section class="section section-tint"><div class="shell split-section"><div><p class="eyebrow">' +
        escapeHtml(page.process.eyebrow) +
        "</p><h2>" +
        escapeHtml(page.process.title) +
        '<br><span class="text-muted">' +
        escapeHtml(page.process.emphasis) +
        '</span></h2></div><ol class="steps-list">' +
        steps +
        "</ol></div></section>" +
        '<section class="section shell home-visit"><div class="visit-card"><div><p class="eyebrow">' +
        escapeHtml(page.visit.eyebrow) +
        "</p><h2>" +
        visitTitle +
        "</h2><p>" +
        escapeHtml(page.visit.description) +
        '</p><div class="button-row"><a class="button button-light" href="contact.html">' +
        escapeHtml(page.visit.button) +
        ' <span aria-hidden="true">→</span></a><a class="visit-phone" href="tel:' +
        escapeHtml(site.contact.phone) +
        '">' +
        escapeHtml(site.contact.phoneDisplay) +
        '</a></div></div><div class="visit-stamp" aria-hidden="true"><span>' +
        escapeHtml(page.visit.stamp).replaceAll("&lt;br&gt;", "<br>") +
        "</span><b>" +
        escapeHtml(page.visit.stampCity) +
        "</b></div></div></section>"
    );
}

startPage(renderHome);
