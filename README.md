# Notes App

A simple mobile Notes app built with Expo, React Native, Expo Router, and TypeScript.

## Overview

This project demonstrates a polished note-taking UI with:

- Notes list with preview cards
- Search by note title
- Add new notes with title and content
- Light/dark theme support with manual override
- Responsive layout for phones and tablets

Notes are stored in component state and seeded with sample note data.

## App preview

![App screenshot](./assets/images/screen.jpeg)

> Replace the image path above with your own screenshot file.

## Built with

- Expo
- Expo Router
- React Native
- TypeScript
- React Navigation
- Expo Image and Expo Splash Screen

## Getting started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the Expo development server

   ```bash
   npm start
   ```

3. Launch the app

   ```bash
   npm run android
   npm run ios
   npm run web
   ```

## Project structure

- `src/app/index.tsx` — main Notes screen and note editor UI
- `src/app/_layout.tsx` — Expo Router root layout
- `app.json` — Expo app configuration

## Usage

- Browse the existing notes on the home screen.
- Use the search field to filter notes by title.
- Tap **Add New Note** to open the editor.
- Enter a title and content, then save to add a new note.

## Notes

- Notes are stored locally in state and do not persist across reloads.
- The UI adapts automatically to light/dark mode and different screen sizes.

## Scripts

- `npm start` — start the Expo development server
- `npm run android` — run on Android
- `npm run ios` — run on iOS
- `npm run web` — run in the browser
- `npm run lint` — run Expo linting

## Learn more

- https://docs.expo.dev
- https://docs.expo.dev/router/introduction/

---

> Mobile Notes app built with Expo and TypeScript.
