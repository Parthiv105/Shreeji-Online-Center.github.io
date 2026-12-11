"use strict";

import {
    escapeHtml,
    formatTime,
    phoneLink,
    renderHero,
    renderLink,
    startPage,
} from "../shared.js";

function renderContact(page, site) {
    var address = site.contact.address;
    var schedule = site.contact.hours
        .map(function (item) {
            return (
                '<tr data-day="' +
                item.day +
                '"><th scope="row">' +
                escapeHtml(item.name) +
                "</th><td>" +
                (item.opens
                    ? formatTime(item.opens) + "–" + formatTime(item.closes)
                    : "Closed") +
                "</td></tr>"
            );
        })
        .join("");
    return (
        renderHero(page.hero, site, false) +
        '<section class="section shell contact-layout"><div class="contact-details">' +
        '<article class="contact-card"><p class="eyebrow">Address</p><h2>' +
        escapeHtml(address.shop + ", " + address.building) +
        "</h2><address>" +
        escapeHtml(
            [
                address.floor,
                address.street,
                address.landmark,
                address.city,
                address.region,
                address.postalCode,
            ].join(", "),
        ) +
        '</address><a class="text-link" href="' +
        escapeHtml(site.contact.maps.directions) +
        '" target="_blank" rel="noopener noreferrer">Open directions <span aria-hidden="true">↗</span></a></article>' +
        '<article class="contact-card"><p class="eyebrow">Phone</p><h2>' +
        phoneLink(site) +
        '</h2><p>Call to check service availability, requirements and current pricing.</p><a class="text-link" href="https://wa.me/' +
        escapeHtml(site.contact.whatsapp) +
        '" target="_blank" rel="noopener noreferrer">Message on WhatsApp <span aria-hidden="true">↗</span></a></article>' +
        '<article class="contact-card hours-card"><p class="eyebrow">Opening hours · ' +
        escapeHtml(site.contact.timezoneLabel) +
        '</p><p class="live-status"><span class="status-dot" data-open-status></span><strong data-hours-message></strong></p>' +
        '<table class="hours-table"><tbody>' +
        schedule +
        "</tbody></table></article></div>" +
        '<div class="map-panel"><iframe title="Map showing ' +
        escapeHtml(site.brand.name) +
        " in " +
        escapeHtml(address.city) +
        '" src="' +
        escapeHtml(site.contact.maps.embed) +
        '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><p>' +
        escapeHtml(
            [address.building, address.street, address.city].join(" · "),
        ) +
        "</p></div></section>" +
        '<section class="section section-tint"><div class="shell privacy-callout"><span class="callout-icon" aria-hidden="true">i</span><div><p class="eyebrow">' +
        escapeHtml(page.planning.eyebrow) +
        "</p><h2>" +
        escapeHtml(page.planning.title) +
        "</h2><p>" +
        escapeHtml(page.planning.description) +
        "</p>" +
        renderLink(page.planning.link, site, "text-link") +
        "</div></div></section>"
    );
}

startPage(renderContact);
