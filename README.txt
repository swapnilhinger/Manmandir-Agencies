MAN MANDIR AGENCIES - WEBSITE (Website Development Final Project)
Swapnil Hinger, roll no. 26121309

=====================================================================
1. FOLDER STRUCTURE
=====================================================================

man-mandir-agencies/
    index.html        Home (hero, categories, brands, why us, "Our Range" slider)
    about.html        About (story, who we serve, how it works, details table)
    products.html     Products (search box, filter buttons, 10 product cards)
    contact.html      Contact (shop details, hours, enquiry form, FAQ)
    404.html          "Page not found" page (GitHub Pages shows it for wrong links)
    style.css         The one stylesheet for all pages
    script.js         The one script for all pages
    README.txt        This file
    images/           20 illustrations (WebP)

Live link (after hosting):  https://swapnilhinger.github.io/man-mandir-agencies/
GitHub repo:                https://github.com/swapnilhinger/man-mandir-agencies


=====================================================================
2. OPEN AND CHECK IN VS CODE
=====================================================================

1. Unzip the folder.
2. VS Code -> File -> Open Folder -> choose "man-mandir-agencies".
3. Right-click index.html -> "Open with Live Server".
4. In Chrome press Ctrl+Shift+I, click the phone icon, and try
   360px, 768px and 1200px widths.


=====================================================================
3. IMAGES
=====================================================================

All pictures are original computer-rendered illustrations made for this
website (styled like product photos), so there is no copyright problem.
They show the type of product, not the exact pack, and the Products page
says so.

To use a real photo instead, save it in the images folder with EXACTLY
the same file name (WebP, same size). No code change needed.
(Free WebP converter: squoosh.app. Or send the photos to Claude.)

Name                              Size (px)    Shows
hero-model.webp                   800 x 1000   Clothes rail + folded T-shirts on a table
category-vests.webp               600 x 600    Grey and white vests
category-tshirts.webp             600 x 600    Stack of folded T-shirts
category-lowers.webp              600 x 600    Hoodie and lower
category-kids.webp                600 x 600    Two kids T-shirts
range-vests.webp                  1200 x 675   Vests on a rail (slider)
range-tshirts.webp                1200 x 675   Shelves of T-shirts (slider)
range-winter.webp                 1200 x 675   Hoodies and lowers (slider)
range-kids.webp                   1200 x 675   Kids T-shirts on a line (slider)
about-shelves.webp                1200 x 675   Shelves behind a shop counter (About)
product-sporto-gym-vest.webp      600 x 750    Charcoal gym vest
product-sporto-mega-vest.webp     600 x 750    Grey vest
product-amul-comfy-vest.webp      600 x 750    White vest
product-macho-vest.webp           600 x 750    Navy vest
product-essa-collar-tshirt.webp   600 x 750    Maroon collar T-shirt
product-essa-round-tshirt.webp    600 x 750    Mustard T-shirt
product-essa-ladies-tshirt.webp   600 x 750    Coral ladies T-shirt
product-essa-hoodie.webp          600 x 750    Slate blue hoodie
product-essa-ladies-lower.webp    600 x 750    Charcoal ladies lower
product-essa-kids-tshirt.webp     600 x 750    Yellow striped kids T-shirt

Do NOT copy photos from Jockey, The Souled Store or brand websites.


=====================================================================
4. CONNECT THE ENQUIRY FORM TO A GOOGLE FORM (about 5 minutes)
=====================================================================

1. Go to forms.google.com -> Blank form.
   Title: "Man Mandir Agencies - Retailer Enquiry".
2. Add these questions in this order:
      Shop name                 (Short answer)
      Your name                 (Short answer)
      Mobile number             (Short answer)
      Town or area              (Short answer)
      Email                     (Short answer)
      Brands                    (Checkboxes) options exactly:
                                Amul Macho, Sporto, Essa, Zoiro, Sebon, Master Piece
      Message                   (Paragraph)
   Leave "Required" OFF on every question (the website already checks
   the fields).
3. Settings -> Responses: set "Collect email addresses" to "Do not collect"
   and turn OFF "Limit to 1 response" (both make people sign in).
4. Click "Publish" (top right). Under "Responders", choose
   "Anyone with the link" -> Publish. A new form takes no answers
   until it is published.
5. Click the 3 dots (top right) -> "Pre-fill form" (older name:
   "Get pre-filled link").
   Type sample answers (shop1, name1, 9999999999, town1, a@b.com,
   tick Amul Macho, msg1) -> "Get link" -> "Copy link".
6. The copied link looks like:
   https://docs.google.com/forms/d/e/1FAIpQLSxxxx/viewform?usp=pp_url&entry.123456789=shop1&entry.222333444=name1 ...
7. Open contact.html and replace:
      TO_REPLACE_FORM_ID        -> the long ID between "/e/" and "/viewform"
      entry.TO_REPLACE_SHOP     -> entry number next to "shop1"
      entry.TO_REPLACE_NAME     -> entry number next to "name1"
      entry.TO_REPLACE_PHONE    -> entry number next to "9999999999"
      entry.TO_REPLACE_TOWN     -> entry number next to "town1"
      entry.TO_REPLACE_EMAIL    -> entry number next to "a@b.com"
      entry.TO_REPLACE_BRANDS   -> entry number next to "Amul Macho"
                                   (all 6 checkboxes use the same one)
      entry.TO_REPLACE_MESSAGE  -> entry number next to "msg1"
   Tip: in VS Code use Ctrl+H (find and replace).
8. Test on the live site: fill the form -> Check My Details -> Send Enquiry.
   Google should say "Your response has been recorded". Check the
   Responses tab of your Google Form.


=====================================================================
5. HOST ON GITHUB PAGES
=====================================================================

1. github.com -> sign in as swapnilhinger -> "+" -> New repository.
2. Name: man-mandir-agencies -> Public -> Create repository.
3. Click "uploading an existing file". Drag in ALL files and the
   images folder -> "Commit changes".
4. Settings -> Pages -> Source: "Deploy from a branch"
   -> Branch: main, folder: / (root) -> Save.
5. Wait 1-2 minutes and refresh. Your link appears at the top:
   https://swapnilhinger.github.io/man-mandir-agencies/
To update later: "Add file" -> "Upload files" with the same names.


=====================================================================
6. TESTING CHECKLIST
=====================================================================

[ ] All navbar links work on every page, current page is highlighted
[ ] Menu button opens and closes the menu on a phone (Escape closes it too)
[ ] Slider: Prev, Next, Pause/Play, dots and auto-change all work
[ ] Products: search box and each filter button show the right cards
[ ] Products: searching "xyz" shows the "No products match" message
[ ] Contact: each FAQ question opens and closes
[ ] Form: empty form shows red messages; a correct form shows Send Enquiry
[ ] Form answer reaches the Google Form Responses tab
[ ] Call, WhatsApp, Directions and email links open the right app
[ ] Keyboard: press Tab on the home page - "Skip to main content" appears,
    and every link and button shows a clear outline
[ ] Looks right at 360px, 768px and 1200px, nothing scrolls sideways
[ ] A wrong address (e.g. .../man-mandir-agencies/abc) shows the 404 page
[ ] Live link opens on another phone (not logged in to GitHub)
[ ] GitHub repo link opens and is public


=====================================================================
7. CHECK WITH THE OWNER BEFORE SUBMITTING
=====================================================================

- Product list: delete any card the shop does not stock
  (each card is one <article> block in products.html).
- Zoiro, Sebon and Master Piece appear only in the brand list.
  Remove them if the shop no longer supplies them.
- The 4.7 JustDial rating was correct in Dec 2026.
- The FAQ answers come from the owner interview and the bill's terms.


=====================================================================
8. ACCESSIBILITY - WHAT WAS ADDED AND WHY
=====================================================================

- Skip link: keyboard users can jump straight past the menu.
- Focus outline: a clear ring shows which link or button is selected.
- alt text on every image, one <h1> per page, headings in order.
- Labels on every form field; red error messages are linked to their
  field (aria-describedby) and marked with aria-invalid.
- aria-expanded on the menu button and FAQ buttons, aria-pressed on the
  filter buttons, aria-current on the current page link: screen readers
  announce what is open, chosen or current.
- aria-live on the product count and form message: screen readers read
  out the new text when it changes.
- Slider has Pause/Play and stops by itself when someone uses it.
- Big touch targets (buttons at least 44px tall) and readable contrast.
- prefers-reduced-motion: no hover animations for people who turn
  motion off in their settings.


=====================================================================
9. SMALL EXTRAS NOT LISTED IN THE SYLLABUS (be ready to explain)
=====================================================================

- <textarea> for the message box (approved).
- <fieldset> and <legend> to group the brand checkboxes.
- aria-* attributes, role="group", scope="row" (accessibility, see 8).
- <meta name="description"> - the short text Google shows in search.
- box-sizing: border-box - keeps padding inside an element's width so
  nothing spills sideways on phones (part of the box model).
- border-radius, box-shadow, transition - rounded corners, soft shadows
  and smooth hover colours that the design brief asked for.
- outline and :focus - the keyboard focus ring.
- @media (prefers-reduced-motion) - see 8.
- max-width, line-height, z-index, cursor, text-decoration, list-style -
  basic layout and text properties.
- method="post" on the form - sends the answers to Google Forms the
  standard way.
- .value - reads what the user typed; e.key - which key was pressed.
- &#8209; - a hyphen that does not break, so "T-shirt" stays on one line.
- 404.html - GitHub Pages shows this page when a link is wrong.
