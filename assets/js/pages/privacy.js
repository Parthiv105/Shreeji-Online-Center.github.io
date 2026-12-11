"use strict";

import { escapeHtml, renderHero, startPage } from "../shared.js";

function renderPrivacy(page, site) {
    var sections = page.sections
        .map(function (section) {
            return (
                "<article><h2>" +
                escapeHtml(section.title) +
                "</h2>" +
                section.paragraphs
                    .map(function (paragraph) {
                        var text = escapeHtml(paragraph)
                            .replaceAll(
                                "{{phone}}",
                                escapeHtml(site.contact.phoneDisplay),
                            )
                            .replaceAll(
                                "{{address}}",
                                escapeHtml(
                                    [
                                        site.contact.address.shop,
                                        site.contact.address.building,
                                        site.contact.address.street,
                                        site.contact.address.city,
                                        site.contact.address.region,
                                        site.contact.address.postalCode,
                                    ].join(", "),
                                ),
                            );
                        return "<p>" + text + "</p>";
                    })
                    .join("") +
                "</article>"
            );
        })
        .join("");
    return (
        renderHero(page.hero, site, false) +
        '<section class="section shell policy-content">' +
        sections +
        '<p class="fine-print">' +
        escapeHtml(page.notice) +
        "</p></section>"
    );
}

startPage(renderPrivacy);
