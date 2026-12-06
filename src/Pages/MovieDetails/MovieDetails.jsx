import { useParams, useNavigate, useSearchParams} from 'react-router-dom';
import {useState,useEffect} from 'react';
import {getMovieDetails} from '../../Services/movieApi.js';
import FavoriteButton from '../../components/FavriteButton/FavoriteButton.jsx';
import WatchlistButton from '../../components/WatchlistButton/WatchlistButton.jsx';
import WatchedButton from '../../components/WatchedButton/WatchedButton.jsx';
import './MovieDetails.css';

function MovieDetails({
  onAddToFavorites,
  onRemoveFromFavorites,
  favorites,
  watchlist,
  onAddToWatchlist,
  onRemoveFromWatchlist,
  watched,
  onAddToWatched,
  onRemoveFromWatched
}) {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const mediaType = searchParams.get('type') || 'movie';
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(()=>{
    async function fetchMovieDetails() {
      try {
        const details = await getMovieDetails(id, mediaType);
        setMovie(details);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchMovieDetails();
  }
  , [id, mediaType]);
  if(loading) {
    return <div className="loading-screen"><h1>Loading...</h1></div>;
  } 
  if(error) {
    return <div className="error-screen"><h1>{error}</h1></div>;
  }
  

  if (!movie) {
    return <div className="error-screen"><h1>Movie not found!</h1></div>;
  }

  const isFavorite = favorites.some(
    (favorite) => favorite.id === movie.id
  );

  const isWatched = watched.some(
    (item) => item.id === movie.id
  );

  return (
    <div className="movie-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <main className="movie-container">
        <section className={`trailer-player ${!movie?.trailerUrl ? 'no-trailer-container' : ''}`}>
          {movie?.trailerUrl ? (
            <iframe
              src={`${movie.trailerUrl}?autoplay=0&controls=1&rel=0`}
              title={`${movie.title} Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <div className="trailer-unavailable">
              <h2>Trailer Unavailable</h2>
              <p>Sorry, no YouTube trailer is available for this movie.</p>
            </div>
          )}
        </section>

        <div className="movie-info">
          <h1 className="movie-main-title">{movie.title}</h1>

          <div className="movie-quick-tags">
            <span className="meta-tag">{movie.year}</span>
            <span className="meta-tag">{movie.genre}</span>
            <span className="meta-tag rating">⭐ {movie.rating}</span>
          </div>

          <p className="movie-main-description">
            {movie.description}
          </p>

          <div className="movie-actions-row">
            <FavoriteButton
              movie={movie}
              onAddToFavorites={onAddToFavorites}
              onRemoveFromFavorites={onRemoveFromFavorites}
              isFavorite={isFavorite}
              variant="icon"
            />
            <WatchlistButton
              movie={movie}
              onAddToWatchlist={onAddToWatchlist}
              onRemoveFromWatchlist={onRemoveFromWatchlist}
              isInWatchlist={watchlist.some((item) => item.id === movie.id)}
            />
            <WatchedButton
              isWatched={isWatched}
              onToggleWatched={() =>
                isWatched
                  ? onRemoveFromWatched(movie.id)
                  : onAddToWatched(movie)
              }
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default MovieDetails;