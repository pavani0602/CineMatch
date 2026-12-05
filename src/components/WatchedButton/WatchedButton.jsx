
import './WatchedButton.css';

function WatchedButton({ isWatched, onToggleWatched }) {
    return (
        <button
            className={`watched-button ${isWatched ? 'active' : ''}`}
            onClick={onToggleWatched}
            aria-label={isWatched ? 'Remove from watched' : 'Mark as watched'}
        >
            
        <svg
        viewBox="0 0 24 24"
        width="21"
        height="21"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        >
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
        </svg>

        </button>
    );
}

export default WatchedButton;
