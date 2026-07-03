# KwanuVocab — GRE Vocabulary Quiz

An interactive GRE vocabulary builder and quiz app with root/etymology breakdowns, study and quiz modes, bookmarks, and search.

## Features

- 600 high-yield GRE words with etymology and root breakdowns
- Study mode and timed quiz mode
- Bookmarking and fuzzy search
- Word data sourced live from a Google Sheet

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```
   npm install
   ```
2. Run the app:
   ```
   npm run dev
   ```

## Deployment (Vercel)

This project is set up to deploy on Vercel out of the box:

- The frontend is a static Vite build (`npm run build`)
- The `/api/words-csv` endpoint is a Vercel serverless function that proxies the Google Sheet CSV to avoid browser CORS issues

Just import the repo into Vercel — no environment variables are required.
