import MovieCard from '../MovieCard/MovieCard';
import './MovieRow.css';
import { useNavigate } from 'react-router-dom';

function MovieRow(props) {
    const {
        title,
        movies,
        isLoading,
        languageCode,
        type,
        favorites,
        watchlist,
        onAddToFavorites,
        onRemoveFromFavorites,
        onAddToWatchlist,
        onRemoveFromWatchlist,
        showExploreMore = true
    } = props;
    const navigate = useNavigate();

    return (
        <section className="movie-row-section">
            <div className="movie-row-heading">
                <h2>{title}</h2>
                {showExploreMore && (
                    <button
                        className="explore-more-link"
                        onClick={() => navigate(
                            type
                                ? `/discover?type=${type}`
                                : `/discover?language=${languageCode}`
                        )}
                    >
                        Explore More →
                    </button>
                )}
            </div>

            <div className="movie-row-container">
                {isLoading ? (
                    Array.from({ length: 6 }).map((_, index) => (
                        <div className="movie-skeleton" key={index}>
                            <div className="skeleton-poster"></div>
                            <div className="skeleton-title"></div>
                            <div className="skeleton-info"></div>
                        </div>
                    ))
                ) : (
                    movies.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            isInMovieRow={true}
                            movie={movie}
                            onAddToFavorites={onAddToFavorites}
                            onRemoveFromFavorites={onRemoveFromFavorites}
                            isFavorite={favorites.some((item) => item.id === movie.id)}
                            isInWatchlist={watchlist.some((item) => item.id === movie.id)}
                            onAddToWatchlist={onAddToWatchlist}
                            onRemoveFromWatchlist={onRemoveFromWatchlist}
                        />
                    ))
                )}
            </div>
        </section>
    );
}

export default MovieRow;