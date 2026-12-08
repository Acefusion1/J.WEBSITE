# UJC website: doing the December 2026 changes in WordPress

This repo is the design preview. The live site is WordPress with the Avada theme, so this guide shows how to build every change from the WordPress dashboard.

**Cost:** R0. Everything uses WordPress itself, Avada (already paid for) and two free plugins (Click to Chat, and WPCode only if you need it). Nothing needs extra hosting.

The only code is two small snippets you paste in **once** (in `wordpress/`). After that, everything is edited in the dashboard.

---

## 1. One-time setup (10 minutes)

1. **NEW badge styles:** copy all of `wordpress/new-badge.css` into **Appearance > Customize > Additional CSS** and publish.
2. **NEW badge + newsletter script:** copy all of `wordpress/new-badge.js`, then paste it between `<script>` and `</script>` in **Avada > Options > Advanced > Code Fields > "Space before &lt;/body&gt;"**.
   - If you can't find that field, install the free **WPCode** plugin: **Code Snippets > Add Snippet > Add Your Custom Code > JavaScript Snippet**, paste the code, set **Location: Site Wide Footer**, and activate it.
3. **Menu CSS classes:** go to **Appearance > Menus**, open **Screen Options** (top right) and tick **CSS Classes**. This adds a "CSS Classes" box to every menu item. The NEW badge needs it.

---

## 2. Home page

**Logo and UJC name on the photo, card on the right, no left-hand text**
1. Edit the Home page with Avada Builder.
2. Hero container: **Background > Background Image** = the shul photo. Add a dark overlay with the container's **Background Color** at about 60% opacity.
3. Make it **2 columns**:
   - Left column: an **Image** element (the logo), then a **Title** element "Umhlanga Jewish Centre", then a **Text** element "It's all about community". Delete the old headline, paragraph and buttons.
   - Right column: the Shabbat times box (see step 4).
4. **Shabbat times box:** add a **Code Block** element in the right column. Paste the `<aside class="shabbat-card">…</aside>` block from `index.html`, plus the "Live Shabbat times" part of `js/main.js` inside `<script>` tags. Hebcal is free and needs no account.

**Centred menu without the logo**
- **Avada > Layouts**, edit the header layout. Delete the **Logo** element, and set the **Menu** element's alignment to **Center**.
- On older Avada headers: **Avada > Options > Header** and pick a centred header layout, with no logo set.

**Remove service times from home:** delete that container from the Home page (it moves to its own page, section 3).

**WhatsApp 071 274 8148**
- Install the free **Click to Chat** plugin (by HoliThemes). Settings: number `27712748148`, style = green round icon, position bottom right.
- In any text or button, link to `https://wa.me/27712748148`. That opens a WhatsApp chat on phones and computers.

**Office hours (Monday to Thursday, 09:00 to 15:30)**
- **Avada > Layouts**, edit the footer layout, and add a Text element: "Office hours: Monday to Thursday, 09:00 to 15:30".
- On older Avada footers: **Appearance > Widgets**, add a Text widget to a footer column.
- Also update the Contact page text.

---

## 3. New pages (Service times, Kevra, Akiva, Beth Din, Newsletter)

For each one: **Pages > Add New**, give it a title (the title sets the address), build it with Avada Builder, then **Publish**.

| Page | Address it gets |
|---|---|
| Service times | `/service-times/` |
| Kevra | `/kevra/` |
| Akiva | `/akiva/` |
| Beth Din | `/beth-din/` |
| Newsletter | `/newsletter/` |

- **Layouts:** copy the sections from `kevra.html`, `akiva.html` and `service-times.html` using Avada containers. Use Title, Text, Image and Button elements, and a **Table** element for the times.
- **Placeholder text:** every gold "Info needed" box in the HTML shows what text or photo goes there.
- **Faster option:** **Avada > Library**, save one container (such as the navy contact strip) and reuse it on other pages.

**Add them to the menu:** **Appearance > Menus**, tick the new pages, then **Add to Menu**. Drag them into place and **Save Menu**.

---

## 4. The NEW badge

**How it works:** you give something a CSS class. The pasted script shows a gold NEW badge on it, and hides the badge by itself after the date you chose.

| You want | CSS class to add |
|---|---|
| NEW until a set date, then it disappears by itself | `new-until-2027-01-08` (use your own date, written YYYY-MM-DD) |
| NEW until you remove it yourself | `is-new` |

**Where to add the class:**
- **Menu link:** **Appearance > Menus**, open the item, type the class into **CSS Classes**, then **Save Menu**.
- **Avada element** (Title, Text, Button): the element's **CSS Class** field.
- **Block editor block:** **Block settings > Advanced > Additional CSS class(es)**.

**To remove it early:** delete the class.

**Newsletters get NEW automatically:** anything published in the last 14 days. You don't add anything for these.

---

## 5. Newsletter archive

**Recommended setup:** each newsletter is a **Post** in a "Newsletter" category. WordPress then handles the date, the newest-first order and the archive for you.

### One-time setup
1. **Posts > Categories:** add a category called **Newsletter**.
2. **Edit the Newsletter page with the block editor.** You can switch a page from Avada Builder to the block editor.
3. Add a **Heading** "Latest newsletter".
4. Add a **Query Loop** block:
   - Settings: Category = Newsletter, Order = Newest to oldest, Items per page = **1**.
   - Inside it: **Post Date**, **Post Title**, **Post Excerpt** (or Post Content).
5. Add a **Heading** "All newsletters".
6. Add a second **Query Loop**:
   - Settings: Category = Newsletter, newest first, 20 per page, with **Pagination**.
   - Inside it: **Post Date** and **Post Title**.
   - **Advanced > Additional CSS class(es)**, type `newsletter-list`. This turns on the automatic NEW badge.
7. Add a **Button** "Subscribe by email" linking to `mailto:shul@umhlangajewishcentre.co.za?subject=Please add me to the UJC newsletter`.

### Adding a newsletter (2 minutes, every time Mandy sends one)
1. **Posts > Add New.**
2. **Title:** the newsletter's name, e.g. "Shabbat Vayeshev".
3. **Body:**
   - **PDF:** add a **File** block and upload the PDF. Turn on **Show inline embed** so people can read it on the page. The File block also has a download button.
   - **Online newsletter** (e.g. Mailchimp's "view in browser" link): add a **Button** "Read online" with that link.
4. **Category:** tick **Newsletter**.
5. **Publish.** It shows under "Latest newsletter" and at the top of the list, with a NEW badge for 14 days.

Mandy doesn't need to change how she sends newsletters. You only add the PDF or the link.

---

## 6. About page

Delete the "Our Rabbi and team" container. Leave everything else.

## 7. Donate page

Delete every container except the one with the three payment boxes (Zapper, Card, EFT). Don't change anything inside the boxes.

**To keep the three boxes level:** in Avada, set the container's **Column Alignment** to **Stretch**. Put each box's button at the bottom by giving it a top margin of "auto", or use equal-height columns.

## 8. Accommodation page

1. In "Places to stay nearby", delete the intro line, the gold note and the two place listings.
2. Add one listing: an Image (apartment photo) and the title **Apartment on Campus**, with its description.
3. Delete the whole "Shabbat while you're here" container.

## 9. Footer

**Avada > Layouts**, edit the footer, and delete the "Follow us" column. Then set the remaining columns to equal widths (for example 3 x 1/3) so there's no empty space.

- The Facebook link moved into the Contact column.
- The newsletter link moved to the Newsletter page.

---

## Checklist after publishing

- [ ] Menu shows Service times, Kevra, Akiva and Newsletter, with NEW badges
- [ ] Each new page opens at its own address
- [ ] Add a test newsletter post: it shows as Latest with NEW, and the PDF opens. Then delete it.
- [ ] WhatsApp bubble opens a chat with 071 274 8148
- [ ] Check on a phone: menu, home hero, donate boxes, footer
