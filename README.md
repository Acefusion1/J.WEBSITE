# Umhlanga Jewish Centre website

Plain HTML, CSS and JS: the design preview of the UJC site. The live site runs on WordPress/Avada. **See [WORDPRESS-GUIDE.md](WORDPRESS-GUIDE.md) for how to build every change in the WordPress dashboard.**

To preview, open the folder in VS Code and use the Live Server extension.

## Pages
| File | Page |
|---|---|
| `index.html` | Home: UJC logo on the shul photo, live Shabbat times, quick links, programmes |
| `about.html` | About us: story and campus |
| `service-times.html` | Service times |
| `lifecycle.html`, `bar-mitzvah.html`, `bat-mitzvah.html` | Life cycle (dropdown) |
| `kevra.html` | Kevra |
| `akiva.html` | Akiva College |
| `beth-din.html` | Beth Din (Beth Din of Johannesburg) |
| `newsletter.html` | Newsletter archive |
| `accommodation.html` | Accommodation: Apartment on Campus |
| `gallery.html` | Gallery |
| `contact.html` | Contact |
| `donate.html` | Donate: the three payment boxes |

The header, footer and WhatsApp bubble are copied into every page. To change them everywhere, use VS Code's Ctrl+Shift+H.

## Adding a newsletter (this preview)
1. Put the PDF in `newsletters/`, e.g. `newsletters/2026-12-11.pdf`.
2. In `newsletter.html`, copy the example `<li>` from the comment into the list, and fill in the date, title and link. For an online newsletter, use the full web address and "Read online".

The list sorts itself newest first, and the newest one shows under "Latest newsletter". Anything from the last 14 days gets a NEW badge.

## NEW badge
Add the class `new-until-YYYY-MM-DD` to any link or heading. It shows a NEW badge until that date, then hides by itself. The class `is-new` shows the badge until you remove it.

The new menu links use `new-until-2027-01-08`.

## Filling in the gaps
Search all files (Ctrl+Shift+F) for `info-needed`. Each gold box says what goes there.

## Logo files (in `images/`)
- `ujc-logo-white.png`: white logo, see-through background, for dark backgrounds and photos (used on the home page)
- `ujc-logo.png`: original navy logo, see-through background, for light backgrounds
- `ujc-logo-white-bg.png`: original logo on white
