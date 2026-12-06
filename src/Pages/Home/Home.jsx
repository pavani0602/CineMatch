// import MovieGrid from '../../components/MovieGrid/MovieGrid.jsx';
import  {useNavigate} from 'react-router-dom';
import {useState,useEffect} from 'react';
import { getMoviesByLanguage,getPopularTVShows,getDramaShows} from '../../Services/movieApi.js';
import MovieRow from '../../components/MovieRow/MovieRow.jsx';
import './Home.css';

function Home(props) {
    const navigate = useNavigate();
    const {movies, favorites, watchlist, onAddToFavorites, onRemoveFromFavorites, onAddToWatchlist, onRemoveFromWatchlist} = props;
    const [teluguMovies, setTeluguMovies] = useState([]);
    const [hindiMovies, setHindiMovies] = useState([]);
    const [englishMovies, setEnglishMovies] = useState([]);
    const [tvShows, setTvShows] = useState([]);
    const [dramaShows, setDramaShows] = useState([]);
    const heroMovies = movies.slice(0, 5);
    const [activeSlide, setActiveSlide] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const currentMovie = heroMovies[activeSlide];
    console.log("Telugu:", teluguMovies);
    console.log("Hindi:", hindiMovies);
    console.log("English:", englishMovies);
    useEffect(() => {
        if (heroMovies.length <= 1) return;
        const interval = setInterval(() => {
            setActiveSlide((prevSlide) => (prevSlide + 1) % heroMovies.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval); // Cleanup on unmount
    }, [heroMovies.length]);
    useEffect(() => {
        async function fetchLanguageMovies() {
            try {
                const telugu = await getMoviesByLanguage('te');
                const hindi = await getMoviesByLanguage('hi');
                const english = await getMoviesByLanguage('en');
                const tv = await getPopularTVShows();
                const [koreanDramas, chineseDramas] = await Promise.all([
                    getDramaShows('ko'),
                    getDramaShows('zh')
                ]);

                const combinedDramas = [
                    ...koreanDramas.movies,
                    ...chineseDramas.movies
                ];

                const uniqueDramas = Array.from(
                    new Map(combinedDramas.map(show => [show.id, show])).values()
                );

                setDramaShows(uniqueDramas);
                setTeluguMovies(telugu.movies);
                setHindiMovies(hindi.movies);
                setEnglishMovies(english.movies);
                setTvShows(tv.movies);
            } catch (error) {
                    console.error("Failed to fetch language movies:", error);
                } finally {
                    setIsLoading(false);
                }
        }

        fetchLanguageMovies();
    }, []);
    
    return (
        <main className="home-page">
        <section
            className="hero"
            onClick={() => {
                if (currentMovie) {
                    navigate(`/movie/${currentMovie.id}`);
                }
            }}
            style={{ cursor: currentMovie ? 'pointer' : 'default' }}
        >
            {/* Background Canvas Layer */}
            {/* <img src="/hero-img.png" alt="Cinematic movie scene" className="hero-image" /> */}
            <img
                src={currentMovie?.backdrop}
                alt={currentMovie?.title || "Trending movie"}
                className="hero-image"
            />
            
            {/* Shadow Mask Layer */}
            <div className="hero-gradient-overlay"></div>

            {/* Floating Text Stack */}
            <div className="hero-content">
            <p className="hero-eyebrow">YOUR NEXT FAVORITE FILM AWAITS</p>
            {currentMovie && (
                <div className="hero-featured-movie">
                    <h2>{currentMovie.title}</h2>
                    <p>⭐ {currentMovie.rating.toFixed(1)} / 10</p>
                </div>
            )}
            <h1>Find your next <span>Obsession.</span></h1>
            <p className="hero-description">
                Discover movies worth watching, save the ones you love, and build your own personal movie collection.
            </p>
            <button
                className="hero-button"
                onClick={(e) => {
                    e.stopPropagation();
                    navigate('/discover');
                }}
            >
                Explore Movies →
            </button>
            </div>
        </section>

        {/* <section className="trending-section">
            <div className="section-heading">
                <div>
                    <p className="section-eyebrow">HANDPICKED FOR YOU</p>
                    <h2>Trending Movies</h2>
                </div>

                <a href="/discover" className="view-all-link">
                View all →
                </a>
            </div>

            <MovieGrid
                movies={movies}
                favorites={favorites}
                onAddToFavorites={onAddToFavorites}
                onRemoveFromFavorites={onRemoveFromFavorites}
                watchlist={watchlist}
                onAddToWatchlist={onAddToWatchlist}
                onRemoveFromWatchlist={onRemoveFromWatchlist}
            />
        </section> */}
        <MovieRow
            title="Popular in Telugu"
            languageCode="te"
            isLoading={isLoading}
            movies={teluguMovies}
            favorites={favorites}
            watchlist={watchlist}
            onAddToFavorites={onAddToFavorites}
            onRemoveFromFavorites={onRemoveFromFavorites}
            onAddToWatchlist={onAddToWatchlist}
            onRemoveFromWatchlist={onRemoveFromWatchlist}
        />
        <MovieRow
            title="Popular in Hindi"
            languageCode="hi"
            isLoading={isLoading}
            movies={hindiMovies}
            favorites={favorites}
            watchlist={watchlist}
            onAddToFavorites={onAddToFavorites}
            onRemoveFromFavorites={onRemoveFromFavorites}
            onAddToWatchlist={onAddToWatchlist}
            onRemoveFromWatchlist={onRemoveFromWatchlist}
        />
        <MovieRow
            title="Popular in English"
            languageCode="en"
            isLoading={isLoading}
            movies={englishMovies}
            favorites={favorites}
            watchlist={watchlist}
            onAddToFavorites={onAddToFavorites}
            onRemoveFromFavorites={onRemoveFromFavorites}
            onAddToWatchlist={onAddToWatchlist}
            onRemoveFromWatchlist={onRemoveFromWatchlist}
        />
        <MovieRow
            title="Popular TV Shows"
            // languageCode="tv"
            type="tv"
            isLoading={isLoading}
            movies={tvShows}
            favorites={favorites}
            watchlist={watchlist}
            onAddToFavorites={onAddToFavorites}
            onRemoveFromFavorites={onRemoveFromFavorites}
            onAddToWatchlist={onAddToWatchlist}
            onRemoveFromWatchlist={onRemoveFromWatchlist}
        />
        <MovieRow
            title="Popular Dramas"
            isLoading={isLoading}
            movies={dramaShows}
            type="drama"
            favorites={favorites}
            watchlist={watchlist}
            onAddToFavorites={onAddToFavorites}
            onRemoveFromFavorites={onRemoveFromFavorites}
            onAddToWatchlist={onAddToWatchlist}
            onRemoveFromWatchlist={onRemoveFromWatchlist}
        />

        <section className="genre-section">
            <div className="section-heading">
                <div>
                    <p className="section-eyebrow">EXPLORE BY GENRE</p>
                    <h2>Explore movies by mood.</h2>
                </div>
                <p className="section-subtitle-right">Find the perfect movie for your mood.</p>
            </div>

            {/* 4-column premium genre deck layout */}
            <div className="genre-grid">
                
                {/* Card 1: Action */}
                <div className="genre-card" onClick={() => navigate('/discover?genre=action')}>
                    <img src="/public/action-bg.png" alt="Action" className="genre-card-bg" />
                    <div className="genre-card-overlay"></div>
                    <div className="genre-card-content">
                        <span className="genre-icon">⚔️</span>
                        <div className="genre-text">
                            <h3 className="genre-name">Action</h3>
                            <p className="genre-desc">Explosive adventures</p>
                        </div>
                    </div>
                    <div className="genre-arrow-btn">→</div>
                </div>

                {/* Card 2: Romance */}
                <div className="genre-card" onClick={() => navigate('/discover?genre=romance')}>
                    <img src="/public/romance-bg.png" alt="Romance" className="genre-card-bg" />
                    <div className="genre-card-overlay"></div>
                    <div className="genre-card-content">
                        <span className="genre-icon">❤️</span>
                        <div className="genre-text">
                            <h3 className="genre-name">Romance</h3>
                            <p className="genre-desc">Stories of love</p>
                        </div>
                    </div>
                    <div className="genre-arrow-btn">→</div>
                </div>

                {/* Card 3: Thriller */}
                <div className="genre-card" onClick={() => navigate('/discover?genre=thriller')}>
                    <img src="/public/thriller-bg.png" alt="Thriller" className="genre-card-bg" />
                    <div className="genre-card-overlay"></div>
                    <div className="genre-card-content">
                        <span className="genre-icon">👁️</span>
                        <div className="genre-text">
                            <h3 className="genre-name">Thriller</h3>
                            <p className="genre-desc">Mysteries and suspense</p>
                        </div>
                    </div>
                    <div className="genre-arrow-btn">→</div>
                </div>

                {/* Card 4: Comedy */}
                <div className="genre-card" onClick={() => navigate('/discover?genre=comedy')}>
                    <img src="/public/comedy-bg.png" alt="Comedy" className="genre-card-bg" />
                    <div className="genre-card-overlay"></div>
                    <div className="genre-card-content">
                        <span className="genre-icon">😀</span>
                        <div className="genre-text">
                            <h3 className="genre-name">Comedy</h3>
                            <p className="genre-desc">Feel-good entertainment</p>
                        </div>
                    </div>
                    <div className="genre-arrow-btn">→</div>
                </div>

            </div>
        </section>



        </main>
    );
}

export default Home;
