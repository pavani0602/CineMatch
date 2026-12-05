import './FavoriteButton.css';
function FavoriteButton(props) {
    const {
        movie,
        onAddToFavorites,
        onRemoveFromFavorites,
        isFavorite,
        variant
    } = props;

    const handleClick = () => {
        isFavorite
            ? onRemoveFromFavorites(movie.id)
            : onAddToFavorites(movie);
    };

    if (variant === 'icon') {
        return (
            <button
                className={`favorite-button favorite-icon-button ${isFavorite ? 'is-favorite' : ''}`}
                onClick={handleClick}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
                <span className="heart-icon">
                    {isFavorite ? '🤎' : '🤍'}
                </span>
            </button>
        );
    }

    return (
        <div
            className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
            onClick={handleClick}
        >
            {isFavorite ? (
                <span className="heart-icon">🤎 Added to Favorites</span>
            ) : (
                <span className="heart-icon">🤍 Add to Favorites</span>
            )}
        </div>
    );
}

export default FavoriteButton;
