"use strict";

import {
    renderCallout,
    renderCta,
    renderDetails,
    renderHero,
    startPage,
} from "./shared.js";

export function renderDetailPage(page, site) {
    var content =
        renderHero(page.hero, site, false) + renderDetails(page.details, site);
    if (page.callout) content += renderCallout(page.callout, site);
    if (page.cta) content += renderCta(page.cta, site);
    return content;
}

export function startDetailPage() {
    startPage(renderDetailPage);
}
