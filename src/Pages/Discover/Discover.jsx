import './Discover.css';
import {useState, useEffect} from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieGrid from '../../components/MovieGrid/MovieGrid';
import { searchMovies, getMoviesByGenre, getMoviesByLanguage, getPopularTVShows , getAnimeMovies, getAnimeTVShows, getDramaShows} from '../../Services/movieApi.js';

function Discover(props) {
  const GENRE_IDS = {
    Action: 28,
    Drama: 18,
    Romance: 10749,
    Thriller: 53,
    Comedy: 35
  };
  const TV_GENRE_IDS = {
  Action: 10759,
  Drama: 18,
  Romance: 10749,
  Thriller: 9648,
  Comedy: 35,
  Animation: 16
};
  const languages = ['ko', 'zh'];
  const [dramaResults, setDramaResults] = useState([]);
  const [dramaTotalPages, setDramaTotalPages] = useState(1);
  const [animeResults, setAnimeResults] = useState([]);
  const [animeTotalPages, setAnimeTotalPages] = useState(1);
  const {movies, favorites, onAddToFavorites, onRemoveFromFavorites,watchlist, onAddToWatchlist, onRemoveFromWatchlist} = props;
  const [searchParams,setSearchParams]=useSearchParams();
  const languageFromUrl = searchParams.get('language');
  const [languageResults, setLanguageResults] = useState([]);
  const [languageTotalPages, setLanguageTotalPages] = useState(1);
  const selectedType = searchParams.get('type') || 'movie';
  const [tvResults, setTvResults] = useState([]);
  const [tvTotalPages, setTvTotalPages] = useState(1);
  // const genreFromUrl=searchParams.get('genre');
  const[searchText,setSearchText]=useState('');
  const [currentPage, setCurrentPage] = useState(1);
  useEffect(() => {
    setCurrentPage(1);
}, [selectedType]);
  useEffect(() => {
    async function loadTVResults() {
        if (selectedType !== 'tv') {
            setTvResults([]);
            setTvTotalPages(1);
            return;
        }

        try {
            const firstPage = await getPopularTVShows(1);
            let allShows = [...firstPage.movies];

            const pagesToFetch = Math.min(firstPage.totalPages, 5);

            for (let page = 2; page <= pagesToFetch; page++) {
                const results = await getPopularTVShows(page);
                allShows = [...allShows, ...results.movies];
            }

            setTvResults(allShows);
            setTvTotalPages(Math.max(1, Math.ceil(allShows.length / 16)));

        } catch (error) {
            console.error("Failed to fetch TV shows:", error);
        }
    }

    loadTVResults();
}, [selectedType]);


useEffect(() => {
    async function loadAnimeResults() {
        if (selectedType !== 'anime') {
            setAnimeResults([]);
            setAnimeTotalPages(1);
            return;
        }

        try {
            const [firstMoviesPage, firstTVPage] = await Promise.all([
                getAnimeMovies(1),
                getAnimeTVShows(1)
            ]);

            let allAnime = [
                ...firstMoviesPage.movies,
                ...firstTVPage.movies
            ];

            const moviePages = Math.min(firstMoviesPage.totalPages, 5);
            const tvPages = Math.min(firstTVPage.totalPages, 5);

            for (let page = 2; page <= Math.max(moviePages, tvPages); page++) {
                const requests = [];

                if (page <= moviePages) {
                    requests.push(getAnimeMovies(page));
                }

                if (page <= tvPages) {
                    requests.push(getAnimeTVShows(page));
                }

                const results = await Promise.all(requests);

                results.forEach((result) => {
                    allAnime = [...allAnime, ...result.movies];
                });
            }

            setAnimeResults(allAnime);
            setAnimeTotalPages(Math.max(1, Math.ceil(allAnime.length / 16)));

        } catch (error) {
            console.error("Failed to fetch anime:", error);
        }
    }

    loadAnimeResults();
}, [selectedType]);

useEffect(() => {
    async function loadDramaResults() {
        if (selectedType !== 'drama') {
            setDramaResults([]);
            setDramaTotalPages(1);
            return;
        }

        const languages = ['ko', 'zh', 'ja', 'th'];

        try {
            const firstPages = await Promise.all(
                languages.map((language) => getDramaShows(language, 1))
            );

            let allDramas = firstPages.flatMap((result) => result.movies);

            const languagePages = firstPages.map((result) =>
                Math.min(result.totalPages, 5)
            );

            const maxPages = Math.max(...languagePages);

            for (let page = 2; page <= maxPages; page++) {
                const requests = languages
                    .map((language, index) => {
                        if (page <= languagePages[index]) {
                            return getDramaShows(language, page);
                        }
                        return null;
                    })
                    .filter(Boolean);

                const results = await Promise.all(requests);

                allDramas = [
                    ...allDramas,
                    ...results.flatMap((result) => result.movies)
                ];
            }

            // Remove duplicate shows
            const uniqueDramas = Array.from(
                new Map(allDramas.map((show) => [show.id, show])).values()
            );

            setDramaResults(uniqueDramas);
            setDramaTotalPages(
                Math.max(1, Math.ceil(uniqueDramas.length / 16))
            );

        } catch (error) {
            console.error("Failed to fetch dramas:", error);
        }
    }

    loadDramaResults();
}, [selectedType]);

  // const [totalPages, setTotalPages] = useState(1);
  const [searchResults, setSearchResults] = useState([]);
  const [genreResults, setGenreResults] = useState([]);
  const [genreTotalPages, setGenreTotalPages] = useState(1);
  useEffect(() => {
  async function loadSearchResults() {
    if (!searchText.trim()) {
      setSearchResults([]);
      return;
    }
    try {
      const firstPage = await searchMovies(searchText, 1);
      let allMovies = [...firstPage.movies];
      const pagesToFetch = Math.min(firstPage.totalPages, 5);
      for (let page = 2; page <= pagesToFetch; page++) {
        const results = await searchMovies(searchText, page);
        allMovies = [...allMovies, ...results.movies];
      }
      setSearchResults(allMovies);
    } catch (error) {
      console.error(error);
    }
  }
  loadSearchResults();
}, [searchText]);
  const[selectedGenre,setSelectedGenre]=useState(()=>{
    const genre=searchParams.get('genre');
    if(genre===null) return 'All genres';
    return genre.charAt(0).toUpperCase()+genre.slice(1);
  });
  useEffect(() => {
  async function loadGenreResults() {
    if (searchText.trim() || selectedGenre === 'All genres') {
      setGenreResults([]);
      setGenreTotalPages(1);
      return;
    }
    const genreId = GENRE_IDS[selectedGenre];
    if (!genreId) return;
    try {
      const results = await getMoviesByGenre(genreId, currentPage);
      setGenreResults(results.movies);
      setGenreTotalPages(results.totalPages);
    } catch (error) {
      console.error(error);
    }
  }
  loadGenreResults();
}, [selectedGenre, currentPage, searchText]);
useEffect(() => {
    async function loadLanguageResults() {
        if (!languageFromUrl) {
            setLanguageResults([]);
            setLanguageTotalPages(1);
            return;
        }

        try {
            const results = await getMoviesByLanguage(languageFromUrl, currentPage);
            setLanguageResults(results.movies);
            setLanguageTotalPages(results.totalPages);
        } catch (error) {
            console.error("Failed to fetch language movies:", error);
        }
    }

    loadLanguageResults();
}, [languageFromUrl, currentPage]);
  const[selectedYear,setSelectedYear]=useState('Any year');
  const[selectedRating,setSelectedRating]=useState('Any rating');
  const[sortBy,setSortBy]=useState('default');
  const moviesToFilter = searchText.trim()
    ? selectedType === 'anime'
        ? animeResults
        : selectedType === 'drama'
            ? dramaResults
            : searchResults
    : selectedType === 'tv'
        ? tvResults
        : selectedType === 'anime'
            ? animeResults
            : selectedType === 'drama'
                ? dramaResults
                : languageFromUrl
                    ? languageResults
                    : selectedGenre !== 'All genres'
                        ? genreResults
                        : movies;
  const filteredMovies = moviesToFilter.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchText.toLowerCase());
    const genreMap =
      selectedType === 'tv' || movie.mediaType === 'tv'
        ? TV_GENRE_IDS
        : GENRE_IDS;

    const matchesGenre =
      selectedGenre === 'All genres' ||
      (movie.genreIds
        ? movie.genreIds.includes(genreMap[selectedGenre])
        : movie.genre?.toLowerCase() === selectedGenre.toLowerCase());
    let matchesYear = false;
    if(selectedYear === 'Any year') {
      matchesYear = true;
    } 
    else if(selectedYear === '2020s') {
      matchesYear = movie.year >= 2020 && movie.year <= 2029;
    }
    else if(selectedYear === '2000s') {
      matchesYear = movie.year >= 2000 && movie.year <= 2009;
    }
    else if(selectedYear === 'Earlier') {
      matchesYear = movie.year < 2000;
    }
    let matchesRating = false;
    if(selectedRating==='Any rating') {
      matchesRating=true;
    }
    else if(selectedRating==='8+'){
      matchesRating = movie.rating>=8 && movie.rating<=10;
    }
    else if(selectedRating==='6.5+') {
      matchesRating = movie.rating>=6.5;
    }
    return matchesSearch && matchesGenre && matchesYear && matchesRating;
  });
  const moviesPerPage = 16;
  const sortedMovies = [...filteredMovies];
  if (sortBy === 'rating') {
    sortedMovies.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'newest') {
    sortedMovies.sort((a, b) => b.year - a.year);
  }
  const startIndex = (currentPage - 1) * moviesPerPage;
  const shouldPaginateLocally =
    searchText.trim() ||
    selectedType === 'tv' ||
    selectedType === 'anime' ||
    selectedType === 'drama';

const paginatedMovies = shouldPaginateLocally
    ? sortedMovies.slice(startIndex, startIndex + moviesPerPage)
    : sortedMovies;
  const activeTotalPages =
    (searchText.trim() ||
        selectedType === 'tv' ||
        selectedType === 'anime' ||
        selectedType === 'drama')
        ? Math.max(1, Math.ceil(filteredMovies.length / moviesPerPage))
        : languageFromUrl
            ? languageTotalPages
            : selectedGenre !== 'All genres'
                ? genreTotalPages
                : 1;
  const handleClearFilters=()=>{
    setSearchText('');
    setSelectedGenre('All genres');
    setSelectedRating('Any rating');
    setSelectedYear('Any year');
    setSortBy('default');
    // setSearchParams({}); (Clears all query parameters)
    //clears only genre query
    const newParams = new URLSearchParams(searchParams); //creates copy of current query parameters
    newParams.delete('genre'); //deletes genre parameter
    newParams.delete('language'); //deletes language parameter
    newParams.delete('type'); //deletes type parameter
    setSearchParams(newParams); //updates url.
    
  }
  
  return (
    <main className="discover-page">
      <section className="discover-intro">
        <h1>Find your next Obsession</h1>
        <p>Search stories from across decades, countries, and points of view.</p>
      </section>
      <section className="discover-controls-container">
        <div className="discover-search-wrapper">
          {/* SVG search magnifying glass icon */}
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor"></line>
          </svg>
          <input 
            type="text" 
            placeholder="Search by title..." 
            value={searchText}
            onChange={(event) => {
              setSearchText(event.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <div className="discover-filter-grid">
          <div className="filter-group">
            <span className="filter-label">GENRE</span>
            <select
              name="genre"
              value={selectedGenre}
              onChange={(event)=>{
                const genre=event.target.value;
                setSelectedGenre(genre);
                setCurrentPage(1);
                if(genre==='All genres'){
                  searchParams.delete('genre');
                }
                else {
                  searchParams.set('genre',genre.toLowerCase());
                }
                setSearchParams(searchParams);
              }}
            >
              <option>All genres</option>
              <option>Action</option>
              <option>Drama</option>
              <option>Romance</option>
              <option>Thriller</option>
              <option>Comedy</option>
            </select>
          </div>
          <div className="filter-group">
            <span className="filter-label">RELEASE</span>
            <select 
              name="release-time"
              value={selectedYear}
              onChange={(event) => {
                setSelectedYear(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option>Any year</option>
              <option>2020s</option>
              <option>2000s</option>
              <option>Earlier</option>
            </select>
          </div>
          <div className="filter-group">
            <span className="filter-label">RATING</span>
            <select 
              name="rating"
              value={selectedRating}
              onChange={(event) => {
                setSelectedRating(event.target.value);
                setCurrentPage(1);
              }}>
              <option>Any rating</option>
              <option>8+</option>
              <option>6.5+</option>
            </select>
          </div>
          <div className='sorting-group'>
            <span className='sorting-label'>SORT BY</span>
            <select 
              name="sorting"
              value={sortBy}
              onChange={(event)=>setSortBy(event.target.value)}>
              <option value="default">Default order</option>
              <option value="newest">Newest releases</option>
              <option value="rating">Highest rated</option>
              </select>
          </div>
          <div className="clear-group">
            <span className="clear-label">CLEAR</span>
            <button className="clear-btn" onClick={handleClearFilters}>
              {/* Refresh/Clear loop icon from your image reference */}
              <svg 
                width="14" 
                height="14" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
              </svg>
              Clear Filters
            </button>
          </div> 
        </div>
      </section>
      <section>
        <div className="discover-movies">
          <MovieGrid 
            movies={paginatedMovies}
            onAddToFavorites={onAddToFavorites}
            onRemoveFromFavorites={onRemoveFromFavorites}
            favorites={favorites}
            watchlist={watchlist}
            onAddToWatchlist={onAddToWatchlist}
            onRemoveFromWatchlist={onRemoveFromWatchlist}
          />
          {(
              searchText.trim() ||
              languageFromUrl ||
              selectedGenre !== 'All genres' ||
              selectedType === 'tv' ||
              selectedType === 'anime' ||
              selectedType === 'drama'
          ) && (
            <div className="pagination">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>

              <span>Page {currentPage} of {activeTotalPages}</span>

              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage >= activeTotalPages}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Discover;
