# Cinema Street

A web platform for discovering movies, TV shows and people from the film industry. Users can browse and search the catalogue, filter titles by year, rating, country, genre and more, watch trailers, rate and review content, add friends and build their own collections.

Live demo: https://cinema-street.yuliia-tkachenko.dev

![Home page](docs/screenshots/home.jpg)

## Features

- Home page with a hero slider of upcoming releases
- Movie, TV show and person pages with details, cast and crew, images and trailers
- Search and advanced filtering (year, vote average, country, person, company, keyword, genres)
- Sign up and sign in with email and password
- Ratings, reviews and replies, reactions
- Personal library: collections of movies, TV shows and people
- User profiles and friends

## Tech stack

- [Next.js 13](https://nextjs.org/) (Pages Router), React 18, TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Firebase](https://firebase.google.com/) Authentication and Realtime Database
- [TMDB API](https://developer.themoviedb.org/) for movie, TV and person data

## Getting started

### Prerequisites

- Node.js 18 or newer and npm
- A [TMDB](https://www.themoviedb.org/settings/api) API key
- A [Firebase](https://console.firebase.google.com/) project with:
  - **Authentication** enabled with the *Email/Password* provider
  - **Realtime Database** created

### 1. Clone and install

```bash
git clone https://github.com/ecspetra/cinema-street.git
cd cinema-street
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root (it is git-ignored) and fill in your keys. The Firebase values are in *Project settings → General → Your apps → SDK setup and configuration*.

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_DATABASE_URL=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
NEXT_PUBLIC_TMDB_API_KEY=
```

### 3. Run in development

```bash
npm run dev
```

Open http://localhost:3000.

### 4. Build for production

```bash
npm run build
npm run start
```

The production server runs on http://localhost:3001.

### Available scripts

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start the development server             |
| `npm run build` | Create an optimized production build     |
| `npm run start` | Serve the production build on port 3001  |
| `npm run lint`  | Run ESLint                               |

## Screenshots

**Movie page**

![Movie page](docs/screenshots/movie.jpg)

**Person page**

![Person page](docs/screenshots/person.jpg)

**TV shows with search and filters**

![TV shows page](docs/screenshots/tv.jpg)

## Project structure

```
src/
├── components/   UI components (pages sections, lists, reviews, profile, etc.)
├── constants/    Routes, API URLs, enums and shared constants
├── context/      Auth and modal providers
├── firebase/     Firebase initialization
├── handlers/     Data fetching and Firebase helpers
├── hooks/        Custom React hooks
└── pages/        Next.js routes (movie, tv, person, profile, collection, auth)
```

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

Designed and developed by Yuliia Tkachenko.
