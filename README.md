# CineMatch 🎬

**Discover movies. Save your favorites. Build your personal movie collection.**

CineMatch is a movie discovery and personal movie library web application built with React. It allows users to explore movies and TV shows, discover content across different languages and genres, watch trailers, and organize their personal collections.

The application fetches movie and TV show data from TMDB through a lightweight Express.js backend, which keeps the API access token secure on the server.

## 🎯 About the Project

CineMatch was built as a hands-on project to learn and practice frontend development using React.

The primary focus was to strengthen my understanding of React concepts, component-based architecture, state management, React Hooks, API integration, client-side routing, and responsive UI development through practical implementation.

The backend serves as a supporting layer for TMDB API integration, while frontend development remained the primary learning objective.

## ✨ Features

- **Trending Movies:** Discover trending movies on the homepage.
- **Multi-language Browsing:** Explore popular movies in Telugu, Hindi, and English.
- **TV Shows & Drama:** Browse popular TV shows and drama content.
- **Movie Discovery:** Search and explore movies and TV shows.
- **Genre Filtering:** Filter content by genre.
- **Language Filtering:** Discover movies based on language.
- **Anime Discovery:** Explore anime movies and TV shows.
- **Sorting & Rating Filters:** Sort discovery results and filter by ratings.
- **Movie Details:** View movie information, ratings, backdrops, and trailers.
- **Top Cast:** Explore the main cast of movies.
- **Similar Movies:** Discover movies related to the currently selected movie.
- **Favorites:** Save movies to a personal favorites collection.
- **Watchlist:** Maintain a list of movies to watch later.
- **Watched Collection:** Keep track of movies already watched.
- **Surprise Me:** Discover a movie at random.
- **Persistent Collections:** Save favorites, watchlist, and watched movies using localStorage.
- **Loading & Error States:** Handle loading, errors, and empty results.
- **Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.

## 🌐 Live Demo

**[Explore CineMatch](https://cinematch-frontend-p4wx.onrender.com)**

The application is deployed using Render, with a React frontend and an Express.js backend.

## 📸 Screenshots

### Home Page
![Home Page](screenshots/Home%20SS.png)

### Discover Page
![Discover Page](screenshots/Discover%20SS.png)

### Movie Details
![Movie Details](screenshots/MovieDetails%20SS.png)

### My Space
![My Space](screenshots/MySpace%20SS.png)

## My Collections
![Favorites](screenshots/Favorites%20SS.png)
![Watchlist](screenshots/WatchList%20SS.png)
![Watched](screenshots/Watched%20SS.png)

## 🛠️ Tech Stack

### Frontend
- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- React Router DOM

### Backend
- Node.js
- Express.js

### API & Data
- TMDB API – Movie and TV show data
- Fetch API – HTTP requests
- Browser localStorage – Persistent user collections

### Development Tools
- Git
- GitHub
- VS Code

## 🚀 Getting Started

Follow these steps to run CineMatch locally.

### Prerequisites
- Node.js and npm installed.
- A TMDB account and API Read Access Token.

### 1. Clone the repository

```bash
git clone https://github.com/pavani0602/CineMatch.git
```

### 2. Navigate to the project directory

```bash
cd CineMatch
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the backend directory and add your TMDB Read Access Token:

```env
TMDB_READ_ACCESS_TOKEN=your_tmdb_token
```

Keep your `.env` file private. Never commit API credentials to GitHub.

### 5. Start the backend server

```bash
npm run server
```

### 6. Start the frontend

Open another terminal in the project directory and run:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 📚 What I Learned

- Building reusable components with React.
- Managing component state using useState.
- Handling side effects using useEffect.
- Implementing navigation with React Router.
- Fetching data from external APIs.
- Handling loading, error, and empty states.
- Persisting data using localStorage.
- Building responsive user interfaces.


## Acknowledgements

- Movie and TV show data provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).

CineMatch uses the TMDB API but is not endorsed or certified by TMDB.

## Author

**Sajjana Gandla Pavani**

- GitHub: [@pavani0602](https://github.com/pavani0602)
