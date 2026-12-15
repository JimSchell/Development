# Jammming

Jammming is a React music playlist application that connects to the Spotify Web API. It lets a user search for tracks, build a playlist and save that playlist to their Spotify account.

## Features

- Search Spotify for tracks.
- View track information, including title, artist and album.
- Add tracks to a playlist and remove them.
- Rename a playlist.
- Authenticate with Spotify using OAuth.
- Save a playlist to the authenticated Spotify account.
- Responsive, dark-themed interface with custom styling.

## Built with

- React
- JavaScript
- HTML
- CSS
- Spotify Web API
- OAuth 2.0
- Vite
- Git and GitHub

## Running the project locally

1. Clone this repository.
2. Open the Jammming project folder in your terminal.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Configure the Spotify application credentials and redirect URI required by the project's authentication setup. The redirect URI configured in the Spotify Developer Dashboard must exactly match the URI used by the application.
5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite in your browser.

## Spotify setup

Jammming requires a Spotify Developer application and a Spotify account to authenticate and save playlists. Add the local development redirect URI used by the project to the Spotify Developer Dashboard. Do not commit client secrets, access tokens or other credentials to GitHub.

Spotify API access and Development Mode restrictions may apply. The project is intended as a learning and portfolio project.

## What I learned

Building Jammming gave me practical experience with React components, props and state, handling user interactions, working with an external API, implementing OAuth authentication, managing asynchronous requests, styling an interactive interface and using Git/GitHub for version control.

## Status

Personal portfolio project. Core search, playlist editing and Spotify playlist-saving functionality have been implemented and tested during development.

## Screenshots

### Search Results
![Jammming Search](./Jammming/public/jammming-search.png)

### Playlist
![Jammming Playlist](./Jammming/public/jammming-playlist.png)