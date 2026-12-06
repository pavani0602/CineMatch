import './MovieCard.css';
import { useNavigate } from 'react-router-dom';
import FavoriteButton from '../FavriteButton/FavoriteButton.jsx';
import WatchlistButton from '../WatchlistButton/WatchlistButton.jsx';
function MovieCard(props) {
  const {  movie, isInMovieRow, onAddToFavorites, onRemoveFromFavorites, isFavorite, isInWatchlist, onAddToWatchlist, onRemoveFromWatchlist } = props;
  const navigate = useNavigate();

  return (
    <article className={isInMovieRow ? "movie-row-card" : ""}>
      <div className="movie-card">
        <div className="movie-poster-container">
          <img
            onClick={() => navigate(`/movie/${movie.id}?type=${movie.mediaType || 'movie'}`)}
            className="movie-poster"
            src={movie.poster}
            alt={movie.title}
          />

          <WatchlistButton
            movie={movie}
            onAddToWatchlist={onAddToWatchlist}
            onRemoveFromWatchlist={onRemoveFromWatchlist}
            isInWatchlist={isInWatchlist}
          />
        </div>
        <h2 onClick={() => navigate(`/movie/${movie.id}?type=${movie.mediaType || 'movie'}`)}>{movie.title}</h2>
        <p className="movie-description">{movie.description}</p>
        <p>Year: {movie.year}  ⭐Rating: {movie.rating}</p>
        <FavoriteButton 
          movie={movie}
          onAddToFavorites={onAddToFavorites}
          onRemoveFromFavorites={onRemoveFromFavorites}
          isFavorite={isFavorite}
        />
      </div>
    </article>
  );
}

export default MovieCard;