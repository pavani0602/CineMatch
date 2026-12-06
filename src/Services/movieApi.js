const GENRE_MAP = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  14: "Fantasy",
  27: "Horror",
  10749: "Romance",
  878: "Science Fiction",
  53: "Thriller"
};
const API_BASE_URL = "https://cinematch-backend-t0wp.onrender.com/api";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const BACKDROP_BASE_URL = "https://image.tmdb.org/t/p/original";

export async function getTrendingMovies() {
  const response = await fetch(`${API_BASE_URL}/trending`);

  if (!response.ok) {
    throw new Error("Failed to fetch trending movies");
  }

  const data = await response.json();

  return data.results.map((movie) => ({
  id: movie.id,
  title: movie.title,
  description: movie.overview,
  year: movie.release_date?.slice(0, 4),
  rating: movie.vote_average,
  originalLanguage: movie.original_language,
  poster: movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : null,
  backdrop: movie.backdrop_path
    ? `${BACKDROP_BASE_URL}${movie.backdrop_path}`
    : null,
  genre: GENRE_MAP[movie.genre_ids?.[0]] || "Unknown",
  trailerUrl: ""
}));
}

export async function getPopularTVShows(page=1) {
    const response = await fetch(`${API_BASE_URL}/tv/popular?page=${page}`);

    if (!response.ok) {
        throw new Error("Failed to fetch popular TV shows");
    }   
    const data = await response.json();
    return {
    movies: data.results.map((show) => ({
    id: show.id,
    title: show.name,
    description: show.overview,
    year: show.first_air_date?.slice(0, 4),
    rating: show.vote_average,
    poster: show.poster_path
        ? `${IMAGE_BASE_URL}${show.poster_path}`
        : null,
    backdrop: show.backdrop_path
        ? `${BACKDROP_BASE_URL}${show.backdrop_path}`
        : null,
        genreIds: show.genre_ids || [],
        mediaType: "tv",
        trailerUrl: ""
})),
totalPages: data.total_pages
};
}

export async function getAnimeMovies(page = 1) {
    const response = await fetch(`${API_BASE_URL}/anime/movies?page=${page}`);

    if (!response.ok) {
        throw new Error("Failed to fetch anime movies");
    }

    const data = await response.json();

    return {
        movies: data.results.map((movie) => ({
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            year: movie.release_date?.slice(0, 4),
            rating: movie.vote_average,
            poster: movie.poster_path
                ? `${IMAGE_BASE_URL}${movie.poster_path}`
                : null,
            backdrop: movie.backdrop_path
                ? `${BACKDROP_BASE_URL}${movie.backdrop_path}`
                : null,
            genreIds: movie.genre_ids || [],
            trailerUrl: "",
            mediaType: "movie"
        })),
        totalPages: data.total_pages
    };
}
export async function getAnimeTVShows(page = 1) {
    const response = await fetch(`${API_BASE_URL}/anime/tv?page=${page}`);

    if (!response.ok) {
        throw new Error("Failed to fetch anime TV shows");
    }

    const data = await response.json();

    return {
        movies: data.results.map((show) => ({
            id: show.id,
            title: show.name,
            description: show.overview,
            year: show.first_air_date?.slice(0, 4),
            rating: show.vote_average,
            poster: show.poster_path
                ? `${IMAGE_BASE_URL}${show.poster_path}`
                : null,
            backdrop: show.backdrop_path
                ? `${BACKDROP_BASE_URL}${show.backdrop_path}`
                : null,
            genreIds: show.genre_ids || [],
            trailerUrl: "",
            mediaType: "tv"
        })),
        totalPages: data.total_pages
    };
}
export async function getMoviesByLanguage(languageCode, page = 1) {
  const response = await fetch(
    `${API_BASE_URL}/language/${languageCode}?page=${page}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch language movies");
  }

  const data = await response.json();

  const movies = data.results.map((movie) => ({
    id: movie.id,
    title: movie.title,
    description: movie.overview,
    year: movie.release_date?.slice(0, 4),
    rating: movie.vote_average,
    poster: movie.poster_path
      ? `${IMAGE_BASE_URL}${movie.poster_path}`
      : null,
    backdrop: movie.backdrop_path
      ? `${BACKDROP_BASE_URL}${movie.backdrop_path}`
      : null,
    genre: GENRE_MAP[movie.genre_ids?.[0]] || "Unknown",
    trailerUrl: ""
  }));
  return {
    movies,
    totalPages: data.total_pages
};
}

export async function getMoviesByGenre(genreId, page = 1) {
    const response = await fetch(
        `${API_BASE_URL}/genre/${genreId}?page=${page}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch genre movies");
    }

    const data = await response.json();

    return {
        movies: data.results.map((movie) => ({
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            year: movie.release_date?.slice(0, 4),
            rating: movie.vote_average,
            poster: movie.poster_path
                ? `${IMAGE_BASE_URL}${movie.poster_path}`
                : null,
            genre: GENRE_MAP[movie.genre_ids?.[0]] || "Unknown",
            genreIds: movie.genre_ids,
            trailerUrl: ""
        })),
        totalPages: data.total_pages
    };
}

export async function searchMovies(searchText,page=1) {
    const response = await fetch(`${API_BASE_URL}/search?query=${encodeURIComponent(searchText)}&page=${page}`);
    if (!response.ok) {
        throw new Error("Failed to search movies");
        }
    const data = await response.json();
    return {
        movies : data.results.map((movie) => ({
        id: movie.id,
        title: movie.title,
        description: movie.overview,
        year: movie.release_date?.slice(0, 4),
        rating: movie.vote_average,
        poster: movie.poster_path
          ? `${IMAGE_BASE_URL}${movie.poster_path}`
          : null,
        genre: GENRE_MAP[movie.genre_ids?.[0]] || "Unknown",
        trailerUrl: ""
    })),
    page: data.page,
    totalPages: data.total_pages
};
}


export async function getMovieDetails(id, mediaType = "movie") {
    const endpoint = mediaType === "tv" ? "tv" : "movie";

    const response = await fetch(
        `${API_BASE_URL}/${endpoint}/${id}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch details");
    }

    const data = await response.json();

    const trailer = data.videos?.results?.find(
        (video) => video.type === "Trailer" && video.site === "YouTube"
    );

    return {
        id: data.id,
        title: data.title || data.name,
        description: data.overview,
        year: (data.release_date || data.first_air_date)?.slice(0, 4) || "N/A",
        rating: data.vote_average,
        poster: data.poster_path
            ? `${IMAGE_BASE_URL}${data.poster_path}`
            : null,
        genre: data.genres?.map((genre) => genre.name).join(", ") || "Unknown",
        mediaType,
        trailerUrl: trailer
            ? `https://www.youtube.com/embed/${trailer.key}`
            : ""
    };
}
export async function getMovieCredits(id) {
    const response = await fetch(
        `${API_BASE_URL}/movie/${id}/credits`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch movie credits");
    }

    const data = await response.json();

    return data.cast.map((actor) => ({
        id: actor.id,
        name: actor.name,
        character: actor.character,
        profile: actor.profile_path
            ? `${IMAGE_BASE_URL}${actor.profile_path}`
            : null
    }));
}
export async function getSimilarMovies(id, page = 1) {
    const response = await fetch(
        `${API_BASE_URL}/movie/${id}/similar?page=${page}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch similar movies");
    }

    const data = await response.json();

    return data.results.map((movie) => ({
        id: movie.id,
        title: movie.title,
        description: movie.overview,
        year: movie.release_date?.slice(0, 4) || "N/A",
        rating: movie.vote_average,
        poster: movie.poster_path
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : null,
        backdrop: movie.backdrop_path
            ? `${BACKDROP_BASE_URL}${movie.backdrop_path}`
            : null,
        genreIds: movie.genre_ids || [],
        mediaType: "movie"
    }));
}
export async function getDramaShows(languageCode, page = 1) {
    const response = await fetch(
        `${API_BASE_URL}/drama/${languageCode}?page=${page}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch drama shows");
    }

    const data = await response.json();

    return {
        movies: data.results.map((show) => ({
            id: show.id,
            title: show.name,
            description: show.overview,
            year: show.first_air_date
                ? show.first_air_date.slice(0, 4)
                : "N/A",
            rating: show.vote_average,
            poster: show.poster_path
                ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
                : null,
            backdrop: show.backdrop_path
                ? `https://image.tmdb.org/t/p/original${show.backdrop_path}`
                : null,
            mediaType: "tv",
            originalLanguage: show.original_language,
            genreIds: show.genre_ids
        })),
        totalPages: data.total_pages
    };
}