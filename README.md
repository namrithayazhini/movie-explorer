# Movie Explorer

React + Vite app to search and browse movies with the OMDb API.

## Features
Search, details page, ratings, type/genre/year filters, pagination,
responsive layout, error handling, loading spinner.

## Run
1. Get a free key at https://www.omdbapi.com/apikey.aspx and activate it from the email.
2. Copy `.env.example` to `.env` and paste your key.
3. `npm install` then `npm run dev`

## AI-assisted activity (edit to match what you actually did)
- Generate: "Create a React MovieCard that shows poster, title, year and rating."
- Refactor: Rating, Poster, Loader and ErrorMessage are separate reusable components;
  useAsync holds the loading/error logic for both pages.
- Troubleshoot: "Old search results overwrite new ones. Why?" Fix: the `active` flag in useAsync.

## Note
Genre filtering works on the current page of results, because OMDb cannot search by genre.
