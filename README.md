# NEXORA website: beginner's guide

Imagination, Reimagined.

## 1. What's in this folder

```
nexora-website/
  index.html      Home page
  work.html       Work (concept projects)
  services.html   Services
  about.html      About the studio and founder
  contact.html    Contact / enquiry form
  style.css       All colours, fonts and layout
  script.js       Mobile menu, animations, work filter, contact form
  README.md       This guide (you do not need to upload it)
```

Keep all files together in ONE folder. The pages link to each other by file name.

## 2. Save the files and preview on your computer

1. Create a folder called `nexora-website`.
2. Put all the files above inside it (if you downloaded the .zip, right-click it and choose Extract/Unzip).
3. Double-click `index.html`. It opens in your browser and everything works offline.

## 3. Easy edits

| I want to change... | Open this file | Look for |
|---|---|---|
| Brand colours | `style.css` | the `:root { ... }` block at the top |
| Headlines and text | the matching `.html` file | change the words between the tags, e.g. `<h1>...</h1>` |
| Add a portfolio project | `work.html` | copy one `<article class="card">` block, change the text, keep `data-cat` as `product`, `animation`, `social`, `ecommerce` or `brand` |
| Founder photo | `index.html` and `about.html` | follow the comment inside `<div class="portrait">`. Create an `images` folder, add `vignesh.jpg`, and use the `<img>` line from the comment |
| Remove the "Concept" label | `work.html` | Only do this when a project is real, completed client work and you have the client's permission |

The navigation bar and footer are the same on every page, so if you change a menu item you must change it in all five `.html` files.

Tip: save your changes, then press refresh in the browser to see them.

## 4. Make the contact form really work

The form does NOT send anything until you connect a free form service. Until then, visitors are told honestly that their message was not sent.

1. Create a free account at https://formspree.io and add a new form using your email address (check their site for current free-plan limits).
2. Copy your form address. It looks like `https://formspree.io/f/abcdwxyz`.
3. Open `script.js`. At the top, paste it between the quotes:
   `FORM_ENDPOINT: "https://formspree.io/f/abcdwxyz"`
4. Save, publish again (section 5), and send yourself a test enquiry. Confirm it arrives in your inbox (check spam too).
5. Delete the "Site owner setup note" block (`<details class="dev-note"> ... </details>`) from `contact.html`.

## 5. Publish free with Cloudflare Pages (no coding tools needed)

Cloudflare sometimes renames buttons, so if a label differs slightly, look for the closest match.

1. Go to https://dash.cloudflare.com/sign-up and create a free account. Verify your email.
2. In the left menu, open **Workers & Pages** (sometimes under "Compute").
3. Click **Create application**, then choose the **Pages** tab and **Upload your static files** (also called "Direct Upload").
4. Type a project name, for example `nexora`. This becomes your address: `nexora.pages.dev`. Click **Create project**.
5. Drag your `nexora-website` folder into the upload box. Check that `index.html` is at the top level of what you upload, not buried inside a second folder. If you drag the .zip from this project, unzip it first and upload the folder contents.
6. Click **Deploy site**. After a short wait you will get a live link like `https://nexora.pages.dev`.
7. Open the link and test every page on your phone.

**To update the site later:** open your project in Cloudflare Pages, choose **Create new deployment**, and upload the updated folder again.

**Your own domain (optional):** in your Pages project, open **Custom domains**, click **Set up a custom domain** and follow the steps. Buying a domain name is not free; the Cloudflare Pages hosting is.

## 6. After publishing (SEO and sharing)

- In each `.html` file you can add a canonical link in the `<head>`: `<link rel="canonical" href="https://your-address/">`.
- For nicer link previews on WhatsApp and social media, add a 1200 x 630 image to the folder and add this line to the `<head>` of each page: `<meta property="og:image" content="https://your-address/og-image.jpg">`.
- Submit your address to Google Search Console so Google finds your pages.

## 7. Honesty checklist

- Everything on the Work page is labelled as a concept using fictional brands. Keep it that way until you have real client work.
- Do not add awards, client logos, team members or numbers unless they are true.
