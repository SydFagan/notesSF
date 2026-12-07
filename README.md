# The Patron Files

Here I have built a notes app in React, modeled on the macOS Notes app, themed after the best game known to man (Deadlock). Everything is stored in the browser's `localStorage`;

## Note Features

- Two-pane layout: a sidebar with the note list and a main panel for the open note. The panes stack on narrow screens.
- Every note has its own URL (`/notes/:noteId`), so refreshing or bookmarking a note opens it again.
- Create, edit (saves as you type), and delete notes.
- Search the sidebar by title or content. The open note stays open even when the search hides it.
- **New note from quote**: fetches a random quote from [DummyJSON](https://dummyjson.com/quotes/random)
- Settings page with a light/dark theme and a "Delete all notes" button that asks for confirmation.
- Styled with Tailwind CSS, including full dark mode.

## Note data shape

Notes are stored as an array of objects under the `localStorage` key `notes-app-notes`:

## AI Usage

For this project, Claude was used to style the site for the Deadlock look. I wanted to do more design and character features, however it would take too long to scour for the headshots and backgrounds I want.

Another Usage of AI was to assist deploying to Netlify so that all the notes can still work when opened directly or refreshed.

Lastly, I had assitance in organizing and writing the README file, so that it explained everything I did in clear terms, rather than long-winded spewls.

## Running locally

```bash
npm install
npm run dev
```

## Deploying to Netlify

- Build command: `npm run build`
- Publish directory: `dist`

`public/_redirects` contains `/*  /index.html  200`, so opening or refreshing a URL like `/notes/<id>` serves the app instead of a Netlify 404.
S
