# KRONE — Student Community Board

A minimalist, editorial-style bulletin board prototype for high school students. Inspired by quiet product-editorial design, not by any copied brand assets.

## Features

- Category filters: Study, Clubs, Events, Free Talk
- Search across title, body, author, and category
- Create posts from the dialog
- Like/unlike posts
- Browser LocalStorage persistence for posts and likes
- Responsive layout for desktop and mobile
- No build process or framework required

## Run locally

Open `index.html` directly in a browser, or use a local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

This is a static HTML/CSS/JavaScript site. Upload the files to your chosen Azure static hosting service or connect the GitHub repository to Azure Static Web Apps.

## Important limitations

Posts and likes are saved only in the current browser profile. This prototype has no shared database, account/login, moderation tools, or cross-device synchronization.

## Project files

- `requirements.md` — assignment requirements definition
- `index.html` — page structure
- `css/style.css` — styling and responsive layout
- `js/app.js` — filters, search, likes, post creation, and local persistence
