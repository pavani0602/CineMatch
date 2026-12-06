import { useState, useEffect } from 'react';
import Header from './components/Header/Header.jsx'
import MovieGrid from './components/MovieGrid/MovieGrid.jsx'
import {Routes, Route} from 'react-router-dom';
import Discover from './Pages/Discover/Discover.jsx';
import Home from './Pages/Home/Home.jsx';
import Footer from './components/Footer/Footer.jsx';
import MovieDetails from './Pages/MovieDetails/MovieDetails.jsx';
import { getTrendingMovies } from './Services/movieApi.js';
import MySpace from './Pages/MySpace/MySpace.jsx';
import { useNavigate } from 'react-router-dom';
import './App.css'

function App() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
  async function loadMovies() {
    try {
      const trendingMovies = await getTrendingMovies();
      setMovies(trendingMovies);
      console.log(trendingMovies.slice(0, 5));
    } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
  }

  loadMovies();
}, []);
  const linksHome= ["Home", "Discover", "Watchlist", "Favorites", "Watched"];
  const linksDiscover= ["Home", "TV Shows", "Anime", "Dramas" ];
  const [watchlist, setWatchlist] = useState(() => {
    try {
      //saving watchlist movies in localstorage
      const savedWatchlist = localStorage.getItem('watchlist');
      if (savedWatchlist === null) {
        return [];
      }   
  //restoring into a javascript object
      const parsedWatchlist = JSON.parse(savedWatchlist);
      return Array.isArray(parsedWatchlist) ? parsedWatchlist : [];
    } catch (error) {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);
  function handleAddToWatchlist(movie) {
    setWatchlist((prevWatchlist) =>
      !prevWatchlist.some((item) => item.id === movie.id)
        ? [...prevWatchlist, movie]
        : prevWatchlist
    );
  }
  function handleRemoveFromWatchlist(movieId) {
    setWatchlist((prevWatchlist) =>
      prevWatchlist.filter((movie) => movie.id !== movieId)
    );
  }
  const [favorites, setFavorites] = useState(() => {
    try {
      //saving favorite movies in localstorage
      const savedFavorites = localStorage.getItem('favorites');

      if (savedFavorites === null) {
        return [];
      }
      //restoring into a javascript object
      const parsedFavorites = JSON.parse(savedFavorites);

      return Array.isArray(parsedFavorites) ? parsedFavorites : [];
    } catch (error) {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);
  
  function handleAddToFavorites(movie) {
    setFavorites((prevFavorites) =>
      !prevFavorites.some((item) => item.id === movie.id)
        ? [...prevFavorites, movie]
        : prevFavorites
    );
  }

  function handleRemoveFromFavorites(movieId) {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((movie) => movie.id !== movieId) 
    );
  } 

  const [watched, setWatched] = useState(() => {
  try {
    const savedWatched = localStorage.getItem('watched');
    if (savedWatched === null) {
      return [];
    }
    const parsedWatched = JSON.parse(savedWatched);
    return Array.isArray(parsedWatched) ? parsedWatched : [];
    } catch (error) {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem('watched', JSON.stringify(watched));
  }, [watched]);

  function handleAddToWatched(movie) {
    setWatched((prevWatched) =>
      !prevWatched.some((item) => item.id === movie.id)
        ? [...prevWatched, movie]
        : prevWatched
    );
  }

  function handleRemoveFromWatched(movieId) {
    setWatched((prevWatched) =>
      prevWatched.filter((movie) => movie.id !== movieId)
    );
  }

  if (loading) {
    return (
        <div className="app-loading">
            <div className="loading-spinner"></div>
            <p>Preparing your cinema experience...</p>
        </div>
    );
  }
  if (error) {
    return (
        <div className="app-error">
            <div className="error-icon">!</div>
            <h2>Something went wrong</h2>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
                Try Again
            </button>
        </div>
    );
  }
  const handleSurpriseMe = () => {
    const randomIndex = Math.floor(Math.random() * movies.length);
    const randomMovie = movies[randomIndex];

    navigate(`/movie/${randomMovie.id}?type=${randomMovie.mediaType || 'movie'}`);
  };

  // const movies = [
  //   {
  //     id:1, 
  //     title: "Sita Ramam",
  //     description: "A heartwarming tale of love and destiny.",
  //     year: 2022,
  //     rating: 8.5,
  //     poster: "/public/sita-ramam.png",
  //     genre: "Romance",
  //     trailerUrl: "https://www.youtube.com/embed/Ljk6tGZ1l3A"
  //   },
  //   {
  //     id:2,
  //     title: "The Great Adventure",
  //     description: "An epic journey across uncharted lands.",
  //     year: 2021,
  //     rating: 7.8,
  //     poster: "/public/the-great-adventure.png",
  //     genre: "Romance",
  //     trailerUrl: "https://www.youtube.com/embed/NhSz86YpihM"
  //   },
  //   {
  //     id:3,
  //     title: "Mystery of the Night",
  //     description: "A thrilling mystery that keeps you on the edge.",
  //     year: 2023,
  //     rating: 9.0,
  //     poster: "/public/mystery-of-the-night.png",
  //     genre:"Thriller",
  //     trailerUrl: "https://www.youtube.com/embed/t6_XoTqimP4"
  //   },
  //   {
  //     id:4,
  //     title: "My name is Nobody",
  //     description: "A hilarious comedy that will leave you in stitches.",
  //     year: 2020,
  //     rating: 7.2,
  //     poster: "/public/my-name-is-nobody.png",
  //     genre:"Comedy",
  //     trailerUrl: "https://www.youtube.com/embed/TMUX8y8bXWE"
  //   }
  // ];  
  
  return (
    <>
      
      <Routes>

        <Route 
          path="/my-space" 
          element={<MySpace 
            favorites={favorites}
            watchlist={watchlist}
            watched={watched}
            />} 
          />
        <Route
          path="/"
          element={
            <>
            <Header 
              title="CineMatch" 
              links={linksHome}
              isLoggedIn={false}
              userProfileImg="https://example.com/user-profile.jpg"
              variant="Home"
            />
            <Home
              movies={movies}
              favorites={favorites}
              watchlist={watchlist}
              onAddToFavorites={handleAddToFavorites}
              onRemoveFromFavorites={handleRemoveFromFavorites}
              onAddToWatchlist={handleAddToWatchlist}
              onRemoveFromWatchlist={handleRemoveFromWatchlist}
            />
            <Footer />
            </>
          }
        />
        <Route
          path="/" 
          element={
          <MovieGrid 
            movies={movies}
            onAddToFavorites={handleAddToFavorites}
            onRemoveFromFavorites={handleRemoveFromFavorites}
            favorites={favorites}
            watchlist={watchlist}
            onAddToWatchlist={handleAddToWatchlist}
            onRemoveFromWatchlist={handleRemoveFromWatchlist}
          />
          }
        />
        <Route 
          path="/watchlist"
          element={
            <>  
              <Header
                title="CineMatch" 
                links={linksHome}
                isLoggedIn={false}
                userProfileImg="https://example.com/user-profile.jpg"
                variant="Home"
              />
              {watchlist.length === 0 ? (
                <div className="empty-collection">
                  <h2>Your watchlist is waiting! 🔖</h2>
                  <p>Found something interesting? Save it here so you won't forget to watch it.</p>
                  <button onClick={() => navigate('/discover')}>
                    Find Your Next Movie
                  </button>
                </div>
              ) : (
                <>
                <div className="collection-page-heading">
                  <h1>On Your Watchlist 🔖</h1>
                  <p>Movies you're looking forward to watching.</p>
                  <span>{watchlist.length} movies</span>
                </div>
                <MovieGrid
                  movies={watchlist}
                  favorites={favorites}
                  onAddToFavorites={handleAddToFavorites}
                  onRemoveFromFavorites={handleRemoveFromFavorites}
                  onAddToWatchlist={handleAddToWatchlist}
                  onRemoveFromWatchlist={handleRemoveFromWatchlist}
                  watchlist={watchlist}
                />
                </>
              )}
            </>
          }
        />
        <Route
          path="/favorites" 
          element={
            <>
            <Header 
              title="CineMatch" 
              links={linksHome}
              isLoggedIn={false}
              userProfileImg="https://example.com/user-profile.jpg"
              variant="Home"
            />
            {favorites.length === 0 ? (
              <div className="empty-collection">
                <h2>No favorites yet! 🤎</h2>
                <p>Discover movies you love and save them here.</p>
                <button onClick={() => navigate('/discover')}>
                  Explore Movies
                </button>
              </div>
            ) : (
              <>
              <div className="collection-page-heading">
                <h1>Your Favorites 🤎</h1>
                <p>The movies that have a special place in your heart.</p>
                <span>{favorites.length} movies</span>
              </div>
              <MovieGrid
                movies={favorites}
                onAddToFavorites={handleAddToFavorites}
                onRemoveFromFavorites={handleRemoveFromFavorites}
                favorites={favorites}
                watchlist={watchlist}
                onAddToWatchlist={handleAddToWatchlist}
                onRemoveFromWatchlist={handleRemoveFromWatchlist}
              />
              </>
            )}
            </>
          }
        />  
        <Route
          path="/watched"
          element={
            <>
              <Header
                title="CineMatch"
                links={linksHome}
                isLoggedIn={false}
                userProfileImg="https://example.com/user-profile.jpg"
                variant="Home"
              />
              {watched.length === 0 ? (
                <div className="empty-collection">
                  <h2>Your movie journey starts here! 👁</h2>
                  <p>You haven't marked any movies as watched yet. Ready for your next adventure?</p>
                  <button onClick={handleSurpriseMe}>
                    Surprise Me!
                  </button>
                </div>
              ) : (
                <>
                <div className="collection-page-heading">
                  <h1>Your Movie Journey 👁</h1>
                  <p>Every movie you've experienced, all in one place.</p>
                  <span>{watched.length} movies</span>
                </div>
                <MovieGrid
                  movies={watched}
                  favorites={favorites}
                  onAddToFavorites={handleAddToFavorites}
                  onRemoveFromFavorites={handleRemoveFromFavorites}
                  watchlist={watchlist}
                  onAddToWatchlist={handleAddToWatchlist}
                  onRemoveFromWatchlist={handleRemoveFromWatchlist}
                />
                </>
              )}
            </>
          }
        />
        <Route
          path="/discover"
          element={
            <>
              <Header 
                title="CineMatch" 
                links={linksDiscover}
                isLoggedIn={false}
                userProfileImg="https://example.com/user-profile.jpg"
                variant="discover"
              />
              <Discover
                movies={movies}
                favorites={favorites}
                onAddToFavorites={handleAddToFavorites}
                onRemoveFromFavorites={handleRemoveFromFavorites}
                watchlist={watchlist} 
                onAddToWatchlist={handleAddToWatchlist}
                onRemoveFromWatchlist={handleRemoveFromWatchlist}
              />
            </>
          }
        />
        <Route
          path="/movie/:id"
          element={
            <MovieDetails
              watched={watched}
              onAddToWatched={handleAddToWatched}
              onRemoveFromWatched={handleRemoveFromWatched}
              movies={movies}
              onAddToFavorites={handleAddToFavorites}
              onRemoveFromFavorites={handleRemoveFromFavorites}
              favorites={favorites}
              watchlist={watchlist}
              onAddToWatchlist={handleAddToWatchlist}
              onRemoveFromWatchlist={handleRemoveFromWatchlist}
            />
          }
        />
        </Routes>
        
    </>
  )
}

export default App
