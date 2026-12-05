import './MySpace.css';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function MySpace({ favorites = [], watchlist = [], watched = [] }) {
  const navigate = useNavigate();
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('cinematch-username') || 'user_0618';
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(userName);

  return (
    <div className="my-space-page">
      <div className="my-space-top">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Back
        </button>
        <div className="my-space-heading">
          <h1>My Movie Space</h1>
          <p>Your personal corner of cinema.</p>
        </div>
      </div>

      <div className="profile-section">
        <div className="profile-avatar">
          👤
        </div>

        <div className="profile-info">
            {isEditing ? (
                <div className="edit-profile">
                <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    placeholder="Enter your name"
                />

                <button onClick={() => {
                    const trimmedName = editedName.trim();

                    if (trimmedName) {
                    setUserName(trimmedName);
                    localStorage.setItem('cinematch-username', trimmedName);
                    setIsEditing(false);
                    }
                }}>
                    Save
                </button>

                <button onClick={() => {
                    setEditedName(userName);
                    setIsEditing(false);
                }}>
                    Cancel
                </button>
                </div>
            ) : (
                <div className="profile-name">
                <h2>{userName}</h2>

                <button
                    className="edit-name-button"
                    onClick={() => setIsEditing(true)}
                    aria-label="Edit display name"
                >
                    ✎
                </button>
                </div>
            )}

            <p>Your personal movie space</p>
            </div>
      </div>

      <div className="collection-section">
        <h2>Your Collections</h2>

        <div className="collection-grid">
          <div className="collection-card" onClick={() => navigate('/favorites')}>
            <span>♥</span>
            <h3>Favorites</h3>
            <p>Movies you love</p>
            <p>{favorites.length} movies</p>
          </div>

          <div className="collection-card" onClick={() => navigate('/watchlist')}>
            <span>🔖</span>
            <h3>Watchlist</h3>
            <p>Movies to watch</p>
            <p>{watchlist.length} movies</p>
          </div>

          <div className="collection-card" onClick={() => navigate('/watched')}>
            <span>👁</span>
            <h3>Watched</h3>
            <p>Movies you've seen</p>
            <p>{watched.length} movies</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MySpace;