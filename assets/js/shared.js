"use strict";

export function escapeHtml(value) {
    return String(value == null ? "" : value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function safeHref(value, site) {
    if (value === "tel") return "tel:" + site.contact.phone;
    if (value === "directions") return site.contact.maps.directions;
    if (value === "whatsapp") return "https://wa.me/" + site.contact.whatsapp;
    if (
        typeof value !== "string" ||
        /^(javascript|data|vbscript):/i.test(value.trim())
    ) {
        return "#";
    }
    return value;
}

function linkAttributes(link, site) {
    var attributes = ' href="' + escapeHtml(safeHref(link.href, site)) + '"';
    if (link.external)
        attributes += ' target="_blank" rel="noopener noreferrer"';
    return attributes;
}

export function renderLink(link, site, className) {
    var label = escapeHtml(link.label);
    if (link.href === "tel" && link.label === "Call")
        label = "Call " + escapeHtml(site.contact.phoneDisplay);
    if (link.href === "tel" && link.label === "Call the shop")
        label = "Call the shop";
    return (
        '<a class="' +
        escapeHtml(className || "text-link") +
        '"' +
        linkAttributes(link, site) +
        ">" +
        label +
        "</a>"
    );
}

function renderButton(link, site) {
    var buttonClass = "button-dark";
    if (link.style === "light") buttonClass = "button-light";
    else if (link.style === "outline") buttonClass = "button-outline";
    else if (link.style === "accent") buttonClass = "button-accent";
    var label =
        link.href === "tel" && link.label === "Call"
            ? "Call " + escapeHtml(site.contact.phoneDisplay)
            : escapeHtml(link.label);
    var href = safeHref(link.href, site);
    if (link.href === "whatsapp" && link.message)
        href += "?text=" + encodeURIComponent(link.message);
    return (
        '<a class="button ' +
        buttonClass +
        '" href="' +
        escapeHtml(href) +
        '"' +
        (link.external || link.href === "whatsapp" || link.href === "directions"
            ? ' target="_blank" rel="noopener noreferrer"'
            : "") +
        ">" +
        label +
        ' <span aria-hidden="true">↗</span></a>'
    );
}

export function renderButtons(buttons, site) {
    if (!buttons?.length) return "";
    return (
        '<div class="button-row">' +
        buttons
            .map(function (button) {
                return renderButton(button, site);
            })
            .join("") +
        "</div>"
    );
}

export function phoneLink(site, label) {
    return (
        '<a href="tel:' +
        escapeHtml(site.contact.phone) +
        '">' +
        escapeHtml(label || site.contact.phoneDisplay) +
        "</a>"
    );
}

function renderHeader(site, pageKey) {
    var brand = site.brand;
    var nav = site.navigation
        .map(function (item) {
            return (
                '<li><a href="' +
                escapeHtml(item.href) +
                '"' +
                (item.page === pageKey ? ' aria-current="page"' : "") +
                ">" +
                escapeHtml(item.label) +
                "</a></li>"
            );
        })
        .join("");
    return (
        '<div class="shell header-inner">' +
        '<a class="brand" href="index.html" aria-label="' +
        escapeHtml(brand.name + " home") +
        '">' +
        '<span class="brand-mark" aria-hidden="true">' +
        escapeHtml(brand.mark) +
        "</span>" +
        '<span class="brand-name">' +
        escapeHtml(brand.shortName) +
        "<span>" +
        escapeHtml(brand.descriptor) +
        "</span></span></a>" +
        '<nav class="desktop-nav" aria-label="Primary"><ul class="nav-list">' +
        nav +
        "</ul></nav>" +
        '<a class="button button-dark header-cta" href="tel:' +
        escapeHtml(site.contact.phone) +
        '">Call the shop <span aria-hidden="true">↗</span></a>' +
        "</div>"
    );
}

function renderFooter(site, pageKey) {
    var brand = site.brand;
    var links = site.navigation
        .filter(function (item) {
            return item.page === "services" || item.page === "contact";
        })
        .map(function (item) {
            return (
                '<a href="' +
                escapeHtml(item.href) +
                '"' +
                (item.page === pageKey ? ' aria-current="page"' : "") +
                ">" +
                escapeHtml(
                    item.page === "contact" ? "Contact & hours" : "Services",
                ) +
                "</a>"
            );
        });
    links.push(
        '<a href="privacy.html"' +
            (pageKey === "privacy" ? ' aria-current="page"' : "") +
            ">Privacy</a>",
    );
    site.social.forEach(function (item) {
        links.push(
            '<a href="' +
                escapeHtml(item.href) +
                '" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(item.label) +
                " ↗</a>",
        );
    });
    return (
        '<div class="shell footer-main"><div>' +
        '<a class="brand footer-brand" href="index.html"><span class="brand-mark" aria-hidden="true">' +
        escapeHtml(brand.mark) +
        '</span><span class="brand-name">' +
        escapeHtml(brand.shortName) +
        "<span>" +
        escapeHtml(brand.descriptor) +
        "</span></span></a>" +
        '<p class="footer-address">' +
        escapeHtml(
            [
                site.contact.address.building,
                site.contact.address.city,
                site.contact.address.postalCode,
            ].join(" · "),
        ) +
        '</p></div><div class="footer-links">' +
        links.join("") +
        "</div></div>" +
        '<div class="shell footer-bottom"><span>© <span data-year>' +
        new Date().getFullYear() +
        "</span> " +
        escapeHtml(brand.name) +
        "</span><span>" +
        escapeHtml(brand.tagline) +
        "</span></div>"
    );
}

function renderDock(site, pageKey) {
    var icons = {
        home: '<path d="m3 10 9-7 9 7M5.5 9v11h13V9M9.5 20v-6h5v6"/>',
        services:
            '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
        call: '<path d="M7 3.5h3l2 5-2 1.5a12 12 0 0 0 4 4l1.5-2 5 2v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 5 5.5a2 2 0 0 1 2-2Z"/>',
        more: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    };
    function action(label, href, icon, key) {
        return (
            '<a class="dock-action" href="' +
            escapeHtml(href) +
            '"' +
            (key === pageKey ? ' aria-current="page"' : "") +
            '><svg viewBox="0 0 24 24" aria-hidden="true">' +
            icon +
            "</svg><span>" +
            escapeHtml(label) +
            "</span></a>"
        );
    }
    var quickLinks = site.quickLinks
        .map(function (item) {
            return (
                '<li><a href="' +
                escapeHtml(item.href) +
                '"' +
                (item.page === pageKey ? ' aria-current="page"' : "") +
                ">" +
                escapeHtml(item.label) +
                ' <span aria-hidden="true">→</span></a></li>'
            );
        })
        .join("");
    return (
        action("Home", "index.html", icons.home, "home") +
        action("Services", "services.html", icons.services, "services") +
        action("Call", "tel:" + site.contact.phone, icons.call, "") +
        '<details class="dock-more"><summary class="dock-action"><svg viewBox="0 0 24 24" aria-hidden="true">' +
        icons.more +
        '</svg><span>More</span></summary><div class="more-menu">' +
        '<p class="more-menu-kicker">QUICK LINKS</p><h2>More from ' +
        escapeHtml(site.brand.shortName) +
        '</h2><p class="more-menu-copy">Forms, document services and directions—all in one place.</p>' +
        '<ul class="more-links">' +
        quickLinks +
        '</ul><p class="more-menu-note">Need to check availability? ' +
        phoneLink(site) +
        ".</p></div></details>"
    );
}

export function renderHero(hero, site, isHome) {
    if (isHome) {
        return (
            '<section class="hero shell"><div class="hero-copy"><p class="eyebrow"><span class="status-dot" aria-hidden="true"></span>' +
            escapeHtml(hero.eyebrow) +
            "</p><h1>" +
            escapeHtml(hero.title) +
            "<br><span>" +
            escapeHtml(hero.emphasis) +
            '</span></h1><p class="hero-intro">' +
            escapeHtml(hero.intro) +
            "</p>" +
            renderButtons([hero.primary, hero.secondary], site) +
            '<p class="hero-note">' +
            escapeHtml(hero.note.split("Call")[0]) +
            phoneLink(site) +
            " to check availability.</p></div>" +
            '<div class="hero-art" role="img" aria-label="' +
            escapeHtml(hero.artLabel) +
            '">' +
            '<div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div>' +
            '<div class="art-sticker sticker-top">' +
            escapeHtml(hero.artSticker).replaceAll("&lt;br&gt;", "<br>") +
            '</div><div class="paper-card paper-back"><span></span><span></span><span></span></div>' +
            '<div class="printer"><div class="printer-top"></div><div class="printer-slot"></div><div class="printer-front"><span class="printer-light"></span><span class="printer-line"></span></div>' +
            '<div class="printer-paper"><i></i><i></i><i></i></div></div><div class="art-sticker sticker-bottom"><span aria-hidden="true">✦</span> ' +
            escapeHtml(hero.artFooter) +
            '</div><span class="art-caption">' +
            escapeHtml(hero.artCaption) +
            "</span></div></section>"
        );
    }
    return (
        '<section class="page-hero shell"><p class="eyebrow">' +
        escapeHtml(hero.eyebrow) +
        "</p><h1>" +
        escapeHtml(hero.title) +
        '<br><span class="text-muted">' +
        escapeHtml(hero.emphasis) +
        '</span></h1><p class="page-intro">' +
        escapeHtml(hero.intro) +
        "</p>" +
        renderButtons(hero.buttons, site) +
        "</section>"
    );
}

export function renderDetails(details, site) {
    var blocks = details
        .map(function (item, index) {
            var paragraphs = (item.paragraphs || [])
                .map(function (text) {
                    return "<p>" + escapeHtml(text) + "</p>";
                })
                .join("");
            var bullets = item.bullets
                ? '<ul class="check-list">' +
                  item.bullets
                      .map(function (text) {
                          return "<li>" + escapeHtml(text) + "</li>";
                      })
                      .join("") +
                  "</ul>"
                : "";
            var tags = item.tags
                ? '<ul class="inline-tags">' +
                  item.tags
                      .map(function (text) {
                          return "<li>" + escapeHtml(text) + "</li>";
                      })
                      .join("") +
                  "</ul>"
                : "";
            var buttons = item.buttons ? renderButtons(item.buttons, site) : "";
            var link = item.link
                ? renderLink(item.link, site, "text-link")
                : "";
            var finePrint = item.finePrint
                ? '<p class="fine-print">' + escapeHtml(item.finePrint) + "</p>"
                : "";
            return (
                '<article class="detail-block" id="' +
                escapeHtml(item.id) +
                '"><span class="detail-index">' +
                String(index + 1).padStart(2, "0") +
                '</span><div><p class="eyebrow">' +
                escapeHtml(item.eyebrow) +
                "</p><h2>" +
                escapeHtml(item.title) +
                "</h2>" +
                paragraphs +
                bullets +
                tags +
                buttons +
                link +
                finePrint +
                "</div></article>"
            );
        })
        .join("");
    return (
        '<section class="section shell detail-list">' + blocks + "</section>"
    );
}

export function renderCta(cta, site) {
    if (!cta) return "";
    var description = cta.description
        ? '<p class="body-muted">' + escapeHtml(cta.description) + "</p>"
        : "";
    return (
        '<section class="section section-tint"><div class="shell cta-row"><div><p class="eyebrow">' +
        escapeHtml(cta.eyebrow) +
        "</p><h2>" +
        escapeHtml(cta.title) +
        "</h2>" +
        description +
        '</div><a class="button button-dark" href="tel:' +
        escapeHtml(site.contact.phone) +
        '">' +
        escapeHtml(cta.button || site.contact.phoneDisplay) +
        ' <span aria-hidden="true">↗</span></a></div></section>'
    );
}

export function renderCallout(callout, site) {
    return (
        '<section class="section section-tint"><div class="shell privacy-callout"><span class="callout-icon" aria-hidden="true">!</span><div><p class="eyebrow">' +
        escapeHtml(callout.eyebrow) +
        "</p><h2>" +
        escapeHtml(callout.title) +
        "</h2><p>" +
        escapeHtml(callout.description) +
        "</p>" +
        renderLink(callout.link, site, "text-link") +
        "</div></div></section>"
    );
}

export function formatTime(value) {
    if (!value) return "Closed";
    var parts = value.split(":");
    var hour = Number(parts[0]);
    var minute = parts[1];
    var suffix = hour >= 12 ? "PM" : "AM";
    var displayHour = hour % 12 || 12;
    return displayHour + ":" + minute + " " + suffix;
}

function applyTheme(site) {
    var root = document.documentElement;
    Object.keys(site.theme.tokens).forEach(function (name) {
        if (
            /^--(?:color|font|space|radius|shadow)-[a-z-]+$/.test(name) &&
            !/[<>;{}]/.test(site.theme.tokens[name])
        ) {
            root.style.setProperty(name, site.theme.tokens[name]);
        }
    });
    root.lang = site.language;
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", site.themeColor);
    var icon = document.querySelector('link[rel="icon"]');
    if (icon) {
        var svg =
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="' +
            escapeHtml(site.theme.tokens["--color-forest"] || "#17382e") +
            '"/><text x="32" y="45" text-anchor="middle" font-family="Georgia,serif" font-size="39" font-weight="700" fill="' +
            escapeHtml(site.theme.tokens["--color-paper"] || "#f6f4ee") +
            '">' +
            escapeHtml(site.brand.mark) +
            "</text></svg>";
        icon.href =
            "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }
}

function applyMeta(page, site) {
    document.title = page.meta.title;
    var description = document.querySelector('meta[name="description"]');
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var ogDescription = document.querySelector(
        'meta[property="og:description"]',
    );
    var ogUrl = document.querySelector('meta[property="og:url"]');
    var locale = document.querySelector('meta[property="og:locale"]');
    var canonical = document.querySelector('link[rel="canonical"]');
    var pageUrl = new URL(page.path, site.url).href;
    if (description) description.content = page.meta.description;
    if (ogTitle) ogTitle.content = page.meta.title;
    if (ogDescription) ogDescription.content = page.meta.description;
    if (ogUrl) ogUrl.content = pageUrl;
    if (locale) locale.content = site.locale;
    if (canonical) canonical.href = pageUrl;
    var address = site.contact.address;
    var schema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: site.brand.name,
        url: site.url,
        telephone: site.contact.phone,
        foundingDate: String(site.brand.established),
        address: {
            "@type": "PostalAddress",
            streetAddress: [
                address.shop,
                address.floor,
                address.building,
                address.street,
                address.landmark,
            ].join(", "),
            addressLocality: address.city,
            addressRegion: address.region,
            postalCode: address.postalCode,
            addressCountry: address.country,
        },
        openingHoursSpecification: site.contact.hours
            .filter(function (hours) {
                return hours.opens && hours.closes;
            })
            .map(function (hours) {
                return {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: hours.name,
                    opens: hours.opens,
                    closes: hours.closes,
                };
            }),
        sameAs: site.social.map(function (item) {
            return item.href;
        }),
    };
    var schemaElement = document.querySelector("[data-business-schema]");
    if (schemaElement) schemaElement.textContent = JSON.stringify(schema);
}

function nextOpening(hours, today) {
    for (var offset = 1; offset <= 7; offset += 1) {
        var day = (today + offset) % 7;
        var next = hours.find(function (item) {
            return item.day === day;
        });
        if (next?.opens) {
            return (
                (offset === 1 ? "tomorrow" : next.name) +
                " at " +
                formatTime(next.opens)
            );
        }
    }
    return "soon";
}

function setOpenStatus(isOpen) {
    var dot = document.querySelector("[data-open-status]");
    if (!dot) return;
    dot.classList.add(isOpen ? "is-open" : "is-closed");
    dot.setAttribute("aria-label", isOpen ? "Open now" : "Closed now");
}

function updateHours(site) {
    var message = document.querySelector("[data-hours-message]");
    if (!message) return;
    var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: site.contact.timezone,
        weekday: "long",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).formatToParts(new Date());
    var values = {};
    parts.forEach(function (part) {
        values[part.type] = part.value;
    });
    var hourNow = Number(values.hour);
    var minuteNow = Number(values.minute);
    var minuteOfDay = hourNow * 60 + minuteNow;
    var today = site.contact.hours.find(function (item) {
        return item.name === values.weekday;
    });
    var todayRow =
        today &&
        document.querySelector('.hours-table [data-day="' + today.day + '"]');
    if (todayRow) todayRow.setAttribute("aria-current", "date");
    if (!today?.opens) {
        message.textContent =
            "Closed · opens " + nextOpening(site.contact.hours, today?.day);
        setOpenStatus(false);
        return;
    }
    var opening =
        Number(today.opens.slice(0, 2)) * 60 + Number(today.opens.slice(3, 5));
    var closing =
        Number(today.closes.slice(0, 2)) * 60 +
        Number(today.closes.slice(3, 5));
    if (minuteOfDay >= opening && minuteOfDay < closing) {
        message.textContent =
            "Open now · closes at " + formatTime(today.closes);
        setOpenStatus(true);
    } else if (minuteOfDay < opening) {
        message.textContent =
            "Closed · opens today at " + formatTime(today.opens);
        setOpenStatus(false);
    } else {
        message.textContent =
            "Closed · opens " + nextOpening(site.contact.hours, today.day);
        setOpenStatus(false);
    }
}

function initializeDirectory() {
    var input = document.querySelector("#service-query");
    var cards = Array.prototype.slice.call(
        document.querySelectorAll("[data-service-grid] [data-category]"),
    );
    var filters = Array.prototype.slice.call(
        document.querySelectorAll("[data-filter]"),
    );
    if (!input || !cards.length) return;
    var count = document.querySelector("[data-result-count]");
    var empty = document.querySelector("[data-empty-state]");
    var activeFilter = "all";
    function update() {
        var query = input.value.trim().toLocaleLowerCase();
        var visible = 0;
        cards.forEach(function (card) {
            var matchesFilter =
                activeFilter === "all" ||
                card.dataset.category === activeFilter;
            var text = (
                card.textContent +
                " " +
                (card.dataset.search || "")
            ).toLocaleLowerCase();
            var show = matchesFilter && (!query || text.includes(query));
            card.hidden = !show;
            if (show) visible += 1;
        });
        if (count)
            count.textContent =
                "Showing " +
                (query || activeFilter !== "all" ? visible + " of " : "all ") +
                cards.length +
                " services";
        if (empty) empty.hidden = visible !== 0;
    }
    var parameters = new URLSearchParams(window.location.search);
    input.value = parameters.get("q") || "";
    input.addEventListener("input", update);
    if (input.form)
        input.form.addEventListener("submit", function (event) {
            event.preventDefault();
            update();
        });
    filters.forEach(function (button) {
        button.addEventListener("click", function () {
            activeFilter = button.dataset.filter || "all";
            filters.forEach(function (filter) {
                filter.setAttribute("aria-pressed", String(filter === button));
            });
            update();
        });
    });
    update();
}

function showError(error) {
    var main = document.querySelector("[data-page]");
    if (!main) return;
    main.setAttribute("aria-busy", "false");
    main.innerHTML =
        '<section class="page-hero shell"><h1>Site content could not be loaded.</h1><p class="page-intro">Check that you are viewing the site through a web server and that assets/data/site.json is available.</p></section>';
    if (window.console && typeof window.console.error === "function") {
        window.console.error("Unable to load site configuration.", error);
    }
}

export function startPage(renderPage) {
    var main = document.querySelector("[data-page]");
    var pageKey = main?.dataset.page;
    fetch("assets/data/site.json")
        .then(function (response) {
            if (!response.ok)
                throw new Error(
                    "Could not load site.json (HTTP " + response.status + ").",
                );
            return response.json();
        })
        .then(function (data) {
            var site = data && data.site;
            if (!site || !site.pages) {
                throw new Error(
                    "Site configuration must contain a site object with page data.",
                );
            }
            var page = pageKey && site.pages[pageKey];
            if (!page) throw new Error("Missing page data for: " + pageKey);
            applyTheme(site);
            applyMeta(page, site);
            document.querySelector("[data-site-header]").innerHTML =
                renderHeader(site, pageKey);
            document.querySelector("[data-site-footer]").innerHTML =
                renderFooter(site, pageKey);
            document.querySelector("[data-mobile-dock]").innerHTML = renderDock(
                site,
                pageKey,
            );
            main.innerHTML = renderPage(page, site);
            main.setAttribute("aria-busy", "false");
            initializeDirectory();
            updateHours(site);
        })
        .catch(showError);
}
