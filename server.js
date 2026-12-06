import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

const TMDB_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN;

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://cinematch-frontend-p4wx.onrender.com"
  ]
}));

app.get("/api/health", (req, res) => {
  res.json({ message: "CineMatch server is running!" });
});

app.get("/api/trending", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.themoviedb.org/3/trending/movie/day",
      {
        headers: {
          Authorization: `Bearer ${TMDB_TOKEN}`,
          accept: "application/json"
        }
      }
    );

    const data = await response.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch trending movies" });
  }
});

app.get("/api/tv/popular", async (req, res) => {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/tv/popular?page=${req.query.page || 1}`,
      {
        headers: {
          Authorization: `Bearer ${TMDB_TOKEN}`,
          accept: "application/json"
        }
      }
    );

    const data = await response.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch popular TV shows" });
  }
});

app.get("/api/anime/movies", async (req, res) => {
  try {
    const page = req.query.page || 1;

    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?with_genres=16&with_original_language=ja&sort_by=popularity.desc&page=${page}`,
      {
        headers: {
          Authorization: `Bearer ${TMDB_TOKEN}`,
          accept: "application/json"
        }
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (error) {
    res.status(500).json({ message: "Failed to fetch anime movies" });
  }
});

app.get("/api/anime/tv", async (req, res) => {
  try {
    const page = req.query.page || 1;

    const response = await fetch(
      `https://api.themoviedb.org/3/discover/tv?with_genres=16&with_original_language=ja&sort_by=popularity.desc&page=${page}`,
      {
        headers: {
          Authorization: `Bearer ${TMDB_TOKEN}`,
          accept: "application/json"
        }
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (error) {
    res.status(500).json({ message: "Failed to fetch anime TV shows" });
  }
});


app.get("/api/genre/:id", async (req, res) => {
    const genreId = req.params.id;
    const page = req.query.page || 1;

    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/discover/movie?with_genres=${genreId}&page=${page}`,
            {
                headers: {
                    Authorization: `Bearer ${TMDB_TOKEN}`,
                    accept: "application/json"
                }
            }
        );

        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch genre movies" });
    }
});

app.get("/api/search", async (req, res) => {
    const query = req.query.query;
    const page = req.query.page || 1;
    console.log("Requested page:", page);
    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&page=${page}`,
            {
            headers: {
                Authorization: `Bearer ${TMDB_TOKEN}`,
                accept: "application/json"
            }
            }
        );
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Failed to search movies" });
    }
});

app.get("/api/movie/:id",async (req, res) => {
    const movieId = req.params.id;
    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/movie/${movieId}?append_to_response=videos`,
            {
            headers: {
                Authorization: `Bearer ${TMDB_TOKEN}`,
                accept: "application/json"
            }
            }
        );
        const data = await response.json();
        res.json(data);
    } catch (error) {
    console.error("Movie details API error:", error);

    res.status(500).json({
        message: "Failed to fetch movie details"
    });
}
});

app.get("/api/movie/:id/credits", async (req, res) => {
    const movieId = req.params.id;

    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/movie/${movieId}/credits`,
            {
                headers: {
                    Authorization: `Bearer ${TMDB_TOKEN}`,
                    accept: "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("TMDB movie credits request failed");
        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.error("Movie credits API error:", error);

        res.status(500).json({
            message: "Failed to fetch movie credits"
        });
    }
});

app.get("/api/movie/:id/similar", async (req, res) => {
    const movieId = req.params.id;
    const page = req.query.page || 1;

    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/movie/${movieId}/similar?page=${page}`,
            {
                headers: {
                    Authorization: `Bearer ${TMDB_TOKEN}`,
                    accept: "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("TMDB similar movies request failed");
        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.error("Similar movies API error:", error);

        res.status(500).json({
            message: "Failed to fetch similar movies"
        });
    }
});

app.get("/api/tv/:id", async (req, res) => {
    const tvId = req.params.id;

    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/tv/${tvId}?append_to_response=videos`,
            {
                headers: {
                    Authorization: `Bearer ${TMDB_TOKEN}`,
                    accept: "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("TMDB TV details request failed");
        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.error("TV details API error:", error);

        res.status(500).json({
            message: "Failed to fetch TV show details"
        });
    }
});

app.get("/api/language/:code", async (req, res) => {
    const languageCode = req.params.code;
    const page = req.query.page || 1;

    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/discover/movie?with_original_language=${languageCode}&sort_by=popularity.desc&page=${page}`,
            {
                headers: {
                    Authorization: `Bearer ${TMDB_TOKEN}`,
                    accept: "application/json"
                }
            }
        );

        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch language movies" });
    }
});

app.get("/api/drama/:code", async (req, res) => {
    const languageCode = req.params.code;
    const page = Number(req.query.page) || 1;

    try {
        const response = await fetch(
            `https://api.themoviedb.org/3/discover/tv?with_original_language=${languageCode}&sort_by=popularity.desc&page=${page}`,
            {
                headers: {
                    Authorization: `Bearer ${TMDB_TOKEN}`,
                    accept: "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("TMDB drama request failed");
        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.error("Drama API error:", error);
        res.status(500).json({
            message: "Failed to fetch drama shows"
        });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`CineMatch server running on http://localhost:${PORT}`);
});