import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || "";
const FAVORITES_STORAGE_KEY = "cinevault_assignment10_favorites_v1";

const MOVIE_LIBRARY = [
  // Dark, Mystery & Psychological Thriller
  {
    imdbID: "tt1130884",
    Title: "Shutter Island",
    Year: "2010",
    Type: "movie",
    Category: "Dark & Mystery",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYzhiNDkyNzktNTZmYS00ZTBjLWQxNjAtM2VzN2U1Njg1ZjllXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
    imdbRating: "8.2",
    Genre: "Mystery, Thriller",
    Runtime: "138 min",
    Director: "Martin Scorsese",
    Actors: "Leonardo DiCaprio, Mark Ruffalo, Ben Kingsley",
    Plot: "In 1954, a U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane on a remote island.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.2/10" },
      { Source: "Rotten Tomatoes", Value: "68%" },
    ],
  },
  {
    imdbID: "tt0114369",
    Title: "Se7en",
    Year: "1995",
    Type: "movie",
    Category: "Dark & Mystery",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BOTUwODM5MTctZjczMi00OTk4LTg3NWUtNmVhMTAzNTNjYjcyXkEyXkFqcGdeQXVyNjU0OTQ0鸡@._V1_SX300.jpg",
    imdbRating: "8.6",
    Genre: "Crime, Drama, Mystery",
    Runtime: "127 min",
    Director: "David Fincher",
    Actors: "Morgan Freeman, Brad Pitt, Kevin Spacey",
    Plot: "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.6/10" },
      { Source: "Rotten Tomatoes", Value: "83%" },
    ],
  },
  {
    imdbID: "tt2267998",
    Title: "Gone Girl",
    Year: "2014",
    Type: "movie",
    Category: "Dark & Mystery",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTk0MDQ3MzAzOV5BMl5BanBnXkFtZTgwNzU1NzE3MjE@._V1_SX300.jpg",
    imdbRating: "8.1",
    Genre: "Drama, Mystery, Thriller",
    Runtime: "149 min",
    Director: "David Fincher",
    Actors: "Ben Affleck, Rosamund Pike, Neil Patrick Harris",
    Plot: "With his wife's disappearance having become the focus of an intense media circus, a man sees the spotlight turned on him when it's suspected he may not be innocent.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.1/10" },
      { Source: "Rotten Tomatoes", Value: "88%" },
    ],
  },
  {
    imdbID: "tt1392214",
    Title: "Prisoners",
    Year: "2013",
    Type: "movie",
    Category: "Dark & Mystery",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTg0NTIzMjQ1NV5BMl5BanBnXkFtZTcwNDc3MzM5OQ@@._V1_SX300.jpg",
    imdbRating: "8.1",
    Genre: "Crime, Drama, Mystery",
    Runtime: "153 min",
    Director: "Denis Villeneuve",
    Actors: "Hugh Jackman, Jake Gyllenhaal, Viola Davis",
    Plot: "When Keller Dover's daughter and her young friend go missing, he takes matters into his own hands as the police pursue multiple leads and the pressure mounts.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.1/10" },
      { Source: "Rotten Tomatoes", Value: "81%" },
    ],
  },
  {
    imdbID: "tt2872732",
    Title: "Nightcrawler",
    Year: "2014",
    Type: "movie",
    Category: "Dark & Mystery",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BN2U1Yzk4OTAtMWRhYy00YmMzLTg0ZTAtZDc5M2Q2ZDAxNzA1XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg",
    imdbRating: "7.8",
    Genre: "Crime, Drama, Thriller",
    Runtime: "117 min",
    Director: "Dan Gilroy",
    Actors: "Jake Gyllenhaal, Rene Russo, Riz Ahmed",
    Plot: "When Lou Bloom, a driven man desperate for work, muscles into the world of L.A. crime journalism, he blurs the line between observer and participant.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "7.8/10" },
      { Source: "Rotten Tomatoes", Value: "95%" },
    ],
  },
  {
    imdbID: "tt1856101",
    Title: "Blade Runner 2049",
    Year: "2017",
    Type: "movie",
    Category: "Dark & Mystery",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxOV5BMl5BanBnXkFtZTgwODk5NjU3MzI@._V1_SX300.jpg",
    imdbRating: "8.0",
    Genre: "Action, Drama, Mystery",
    Runtime: "164 min",
    Director: "Denis Villeneuve",
    Actors: "Ryan Gosling, Ana de Armas, Harrison Ford",
    Plot: "Young blade runner K's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard, who's been missing for thirty years.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.0/10" },
      { Source: "Rotten Tomatoes", Value: "88%" },
    ],
  },
  {
    imdbID: "tt0482571",
    Title: "The Prestige",
    Year: "2006",
    Type: "movie",
    Category: "Dark & Mystery",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjA4NDI0MTIxNF5BMl5BanBnXkFtZTcwNTM0MzMzMw@@._V1_SX300.jpg",
    imdbRating: "8.5",
    Genre: "Drama, Mystery, Sci-Fi",
    Runtime: "130 min",
    Director: "Christopher Nolan",
    Actors: "Christian Bale, Hugh Jackman, Scarlett Johansson",
    Plot: "After a tragic accident, two stage magicians in 1890s London engage in a battle to create the ultimate illusion while sacrificing everything they have.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.5/10" },
      { Source: "Rotten Tomatoes", Value: "76%" },
    ],
  },
  {
    imdbID: "tt0209144",
    Title: "Memento",
    Year: "2000",
    Type: "movie",
    Category: "Dark & Mystery",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZTcyNjk1MjItYzI3Mi00ACE4LWI5ZjUtN2Y1NjBkMzQ0NmI2XkEyXkFqcGdeQXVyNjU0OTQ0鸡@._V1_SX300.jpg",
    imdbRating: "8.4",
    Genre: "Mystery, Thriller",
    Runtime: "113 min",
    Director: "Christopher Nolan",
    Actors: "Guy Pearce, Carrie-Anne Moss, Joe Pantoliano",
    Plot: "A man with short-term memory loss attempts to track down his wife's murderer using notes and tattoos.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.4/10" },
      { Source: "Rotten Tomatoes", Value: "93%" },
    ],
  },

  // Romantic Movies
  {
    imdbID: "tt3783958",
    Title: "La La Land",
    Year: "2016",
    Type: "movie",
    Category: "Romantic",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_SX300.jpg",
    imdbRating: "8.0",
    Genre: "Comedy, Drama, Music",
    Runtime: "128 min",
    Director: "Damien Chazelle",
    Actors: "Ryan Gosling, Emma Stone, John Legend",
    Plot: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.0/10" },
      { Source: "Rotten Tomatoes", Value: "91%" },
    ],
  },
  {
    imdbID: "tt0332280",
    Title: "The Notebook",
    Year: "2004",
    Type: "movie",
    Category: "Romantic",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTk3OTM5Njg5M15BMl5BanBnXkFtZTcwTC00MzU1Mw@@._V1_SX300.jpg",
    imdbRating: "7.8",
    Genre: "Drama, Romance",
    Runtime: "123 min",
    Director: "Nick Cassavetes",
    Actors: "Gena Rowlands, James Garner, Rachel McAdams",
    Plot: "A poor yet passionate young man falls in love with a rich young woman, giving her a sense of freedom, but they are soon separated because of their social differences.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "7.8/10" },
      { Source: "Rotten Tomatoes", Value: "54%" },
    ],
  },
  {
    imdbID: "tt0414387",
    Title: "Pride & Prejudice",
    Year: "2005",
    Type: "movie",
    Category: "Romantic",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTA1NDQ3NTUyOTNeQTJeQWpwZ15BbWU3MDA0MzA4MzE@._V1_SX300.jpg",
    imdbRating: "7.8",
    Genre: "Drama, Romance",
    Runtime: "129 min",
    Director: "Joe Wright",
    Actors: "Keira Knightley, Matthew Macfadyen, Brenda Blethyn",
    Plot: "Sparks fly when spirited Elizabeth Bennet meets single, rich, and proud Mr. Darcy in Georgian-era England.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "7.8/10" },
      { Source: "Rotten Tomatoes", Value: "87%" },
    ],
  },
  {
    imdbID: "tt0112471",
    Title: "Before Sunrise",
    Year: "1995",
    Type: "movie",
    Category: "Romantic",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZDdiZTAwYzAtMTlkYi00YmMwLWJJNjAtODg1ZjZjNmU1ZjE3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg",
    imdbRating: "8.1",
    Genre: "Drama, Romance",
    Runtime: "101 min",
    Director: "Richard Linklater",
    Actors: "Ethan Hawke, Julie Delpy, Andrea Eckert",
    Plot: "A young man and woman meet on a train in Europe and wind up spending one evening together in Vienna.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.1/10" },
      { Source: "Rotten Tomatoes", Value: "100%" },
    ],
  },
  {
    imdbID: "tt2674426",
    Title: "Me Before You",
    Year: "2016",
    Type: "movie",
    Category: "Romantic",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTQ2NjE4NDE2MV5BMl5BanBnXkFtZTgwOTIwNDE5ODE@._V1_SX300.jpg",
    imdbRating: "7.4",
    Genre: "Drama, Romance",
    Runtime: "110 min",
    Director: "Thea Sharrock",
    Actors: "Emilia Clarke, Sam Claflin, Janet McTeer",
    Plot: "A girl in a small town forms an unlikely bond with a recently-paralyzed man she's taking care of.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "7.4/10" },
      { Source: "Rotten Tomatoes", Value: "54%" },
    ],
  },
  {
    imdbID: "tt0783233",
    Title: "Atonement",
    Year: "2007",
    Type: "movie",
    Category: "Romantic",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMzA5NTM5Nzk4MV5BMl5BanBnXkFtZTcwODQ2MzU5MQ@@._V1_SX300.jpg",
    imdbRating: "7.8",
    Genre: "Drama, Mystery, Romance",
    Runtime: "123 min",
    Director: "Joe Wright",
    Actors: "Keira Knightley, James McAvoy, Saoirse Ronan",
    Plot: "A young writer as an adult tries to right a wrongful accusation she made during her childhood that changed the lives of several people.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "7.8/10" },
      { Source: "Rotten Tomatoes", Value: "83%" },
    ],
  },

  // Sci-Fi, Thriller & Action Classics
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Type: "movie",
    Category: "Sci-Fi & Action",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    imdbRating: "8.8",
    Genre: "Action, Adventure, Sci-Fi",
    Runtime: "148 min",
    Director: "Christopher Nolan",
    Actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    Plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.8/10" },
      { Source: "Rotten Tomatoes", Value: "87%" },
    ],
  },
  {
    imdbID: "tt0816692",
    Title: "Interstellar",
    Year: "2014",
    Type: "movie",
    Category: "Sci-Fi & Action",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkN2FiODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
    imdbRating: "8.7",
    Genre: "Adventure, Drama, Sci-Fi",
    Runtime: "169 min",
    Director: "Christopher Nolan",
    Actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    Plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.7/10" },
      { Source: "Rotten Tomatoes", Value: "73%" },
    ],
  },
  {
    imdbID: "tt0468569",
    Title: "The Dark Knight",
    Year: "2008",
    Type: "movie",
    Category: "Sci-Fi & Action",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
    imdbRating: "9.0",
    Genre: "Action, Crime, Drama",
    Runtime: "152 min",
    Director: "Christopher Nolan",
    Actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
    Plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "9.0/10" },
      { Source: "Rotten Tomatoes", Value: "94%" },
    ],
  },
  {
    imdbID: "tt1160419",
    Title: "Dune",
    Year: "2021",
    Type: "movie",
    Category: "Sci-Fi & Action",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BN2FjNmEyNWMtYzM0ZS00NjIyLTg5YzYtYThlMGVjNzE1OGViXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg",
    imdbRating: "8.0",
    Genre: "Action, Adventure, Drama",
    Runtime: "155 min",
    Director: "Denis Villeneuve",
    Actors: "Timothée Chalamet, Rebecca Ferguson, Zendaya",
    Plot: "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset while its heir becomes troubled by visions of a dark future.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.0/10" },
      { Source: "Rotten Tomatoes", Value: "83%" },
    ],
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Type: "movie",
    Category: "Dark & Mystery",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTI@._V1_SX300.jpg",
    imdbRating: "8.5",
    Genre: "Drama, Thriller",
    Runtime: "132 min",
    Director: "Bong Joon Ho",
    Actors: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
    Plot: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.5/10" },
      { Source: "Rotten Tomatoes", Value: "99%" },
    ],
  },
  {
    imdbID: "tt0137523",
    Title: "Fight Club",
    Year: "1999",
    Type: "movie",
    Category: "Dark & Mystery",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMmEzNTkxYjQtZTc0MC00YTVjLTg5ZTEtZWMwOWVlYzY0NWIwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
    imdbRating: "8.8",
    Genre: "Drama",
    Runtime: "139 min",
    Director: "David Fincher",
    Actors: "Brad Pitt, Edward Norton, Meat Loaf",
    Plot: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.8/10" },
      { Source: "Rotten Tomatoes", Value: "79%" },
    ],
  },
  {
    imdbID: "tt2911666",
    Title: "John Wick",
    Year: "2014",
    Type: "movie",
    Category: "Sci-Fi & Action",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTU2NjA1ODgzMF5BMl5BanBnXkFtZTgwMTM2MTI4MjE@._V1_SX300.jpg",
    imdbRating: "7.4",
    Genre: "Action, Crime, Thriller",
    Runtime: "101 min",
    Director: "Chad Stahelski, David Leitch",
    Actors: "Keanu Reeves, Michael Nyqvist, Alfie Allen",
    Plot: "An ex-hit-man comes out of retirement to track down the gangsters that took everything from him.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "7.4/10" },
      { Source: "Rotten Tomatoes", Value: "87%" },
    ],
  },
  {
    imdbID: "tt4633694",
    Title: "Spider-Man: Into the Spider-Verse",
    Year: "2018",
    Type: "movie",
    Category: "Sci-Fi & Action",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjMwNDkxMTgzOF5BMl5BanBnXkFtZTgwNTkwNTQ3NjM@._V1_SX300.jpg",
    imdbRating: "8.4",
    Genre: "Animation, Action, Adventure",
    Runtime: "117 min",
    Director: "Bob Persichetti, Peter Ramsey, Rodney Rothman",
    Actors: "Shameik Moore, Jake Johnson, Hailee Steinfeld",
    Plot: "Teen Miles Morales becomes the Spider-Man of his universe and must join with five spider-powered individuals from other dimensions.",
    Ratings: [
      { Source: "Internet Movie Database", Value: "8.4/10" },
      { Source: "Rotten Tomatoes", Value: "97%" },
    ],
  },
];

const CATEGORIES = ["All", "Dark & Mystery", "Romantic", "Sci-Fi & Action"];

const QUICK_PICKS = [
  "Shutter Island",
  "Se7en",
  "Gone Girl",
  "La La Land",
  "The Notebook",
  "Pride & Prejudice",
  "Interstellar",
  "Dune",
];

function readStoredFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [MOVIE_LIBRARY[0], MOVIE_LIBRARY[8]];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [MOVIE_LIBRARY[0]];
  } catch {
    return [MOVIE_LIBRARY[0]];
  }
}

function PosterArt({ title, year, rating, category, large = false }) {
  const paletteByCategory = {
    "Dark & Mystery":
      "linear-gradient(155deg, rgba(15, 23, 42, 0.98), rgba(88, 28, 135, 0.45) 55%, rgba(185, 28, 28, 0.35))",
    Romantic:
      "linear-gradient(155deg, rgba(190, 24, 93, 0.38), rgba(124, 58, 237, 0.32) 55%, rgba(15, 23, 42, 0.96))",
    "Sci-Fi & Action":
      "linear-gradient(155deg, rgba(245, 158, 11, 0.3), rgba(37, 99, 235, 0.35) 55%, rgba(15, 23, 42, 0.96))",
  };

  return (
    <div
      style={{
        background: paletteByCategory[category] || paletteByCategory["Sci-Fi & Action"],
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: large ? "24px" : "16px",
        height: "100%",
        width: "100%",
        textAlign: "left",
        border: "1px solid rgba(255,255,255,0.09)",
      }}
    >
      <span
        style={{
          fontSize: "0.7rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#fbbf24",
        }}
      >
        {category || "CineVault Pick"}
      </span>
      <div>
        <div
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: large ? "1.45rem" : "1.05rem",
            fontWeight: 700,
            lineHeight: 1.25,
            color: "#ffffff",
            marginBottom: "8px",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: "0.8rem",
            color: "#e2e8f0",
            fontWeight: 600,
          }}
        >
          {year || "Classic"} {rating && rating !== "—" ? `• ★ ${rating}` : ""}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);

  const [apiMovies, setApiMovies] = useState([]);
  const [apiTotalResults, setApiTotalResults] = useState(0);
  const [ratingsMap, setRatingsMap] = useState(() => {
    const map = {};
    MOVIE_LIBRARY.forEach((m) => {
      map[m.imdbID] = m.imdbRating;
    });
    return map;
  });
  const [brokenPosters, setBrokenPosters] = useState({});
  const [loading, setLoading] = useState(false);
  const [statusBanner, setStatusBanner] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [activeView, setActiveView] = useState("discover");

  const [favorites, setFavorites] = useState(readStoredFavorites);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  const filteredCuratedMovies = useMemo(() => {
    return MOVIE_LIBRARY.filter((movie) => {
      const matchesCategory =
        selectedCategory === "All" || movie.Category === selectedCategory;
      const matchesQuery =
        !debouncedQuery ||
        movie.Title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        (movie.Genre &&
          movie.Genre.toLowerCase().includes(debouncedQuery.toLowerCase())) ||
        (movie.Category &&
          movie.Category.toLowerCase().includes(debouncedQuery.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, debouncedQuery]);

  // Only call OMDb search when user explicitly types a search query
  useEffect(() => {
    let active = true;

    async function fetchSearchedMovies() {
      if (!debouncedQuery) {
        setApiMovies([]);
        setApiTotalResults(0);
        setErrorMsg("");
        setStatusBanner(
          selectedCategory === "All"
            ? `Showing ${MOVIE_LIBRARY.length} curated dark/mystery, romantic & blockbuster films. Search any title or pick a mood tab above.`
            : `Showing ${filteredCuratedMovies.length} curated ${selectedCategory} films.`
        );
        return;
      }

      const hasKey =
        Boolean(API_KEY) && API_KEY !== "your_actual_omdb_api_key_here";

      if (!hasKey) {
        setApiMovies([]);
        setApiTotalResults(0);
        setStatusBanner(
          `Showing curated matches for "${debouncedQuery}".`
        );
        return;
      }

      setLoading(true);
      setErrorMsg("");

      try {
        const url = `https://www.omdbapi.com/?apikey=${encodeURIComponent(
          API_KEY
        )}&s=${encodeURIComponent(debouncedQuery)}&type=movie&page=${page}`;
        const res = await fetch(url);
        const data = await res.json();

        if (!active) return;

        if (data.Response === "True" && Array.isArray(data.Search)) {
          const curatedById = new Map(
            MOVIE_LIBRARY.map((m) => [m.imdbID, m])
          );
          const merged = data.Search.map((item) => {
            const known = curatedById.get(item.imdbID);
            return {
              ...known,
              ...item,
              Poster:
                item.Poster && item.Poster !== "N/A"
                  ? item.Poster
                  : known?.Poster || "N/A",
            };
          });

          setApiMovies(merged);
          setApiTotalResults(Number(data.totalResults) || merged.length);
          setStatusBanner(
            `Showing curated & live OMDb results for "${debouncedQuery}"`
          );

          const ratingEntries = await Promise.all(
            merged.slice(0, 10).map(async (item) => {
              if (item.imdbRating && item.imdbRating !== "N/A") {
                return [item.imdbID, item.imdbRating];
              }
              try {
                const dRes = await fetch(
                  `https://www.omdbapi.com/?apikey=${encodeURIComponent(
                    API_KEY
                  )}&i=${encodeURIComponent(item.imdbID)}`
                );
                const dData = await dRes.json();
                return [
                  item.imdbID,
                  dData.imdbRating && dData.imdbRating !== "N/A"
                    ? dData.imdbRating
                    : "N/A",
                ];
              } catch {
                return [item.imdbID, "N/A"];
              }
            })
          );

          if (!active) return;
          setRatingsMap((prev) => {
            const next = { ...prev };
            for (const [id, rating] of ratingEntries) {
              next[id] = rating;
            }
            return next;
          });
        } else {
          setApiMovies([]);
          setApiTotalResults(0);
          if (filteredCuratedMovies.length === 0) {
            setErrorMsg(
              data.Error || `No movies found for "${debouncedQuery}".`
            );
          } else {
            setStatusBanner(
              `Showing curated matches for "${debouncedQuery}".`
            );
          }
        }
      } catch {
        if (!active) return;
        setApiMovies([]);
        setApiTotalResults(0);
        setStatusBanner(
          `Showing curated matches for "${debouncedQuery}".`
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchSearchedMovies();
    return () => {
      active = false;
    };
  }, [debouncedQuery, page, selectedCategory, filteredCuratedMovies.length]);

  const combinedDiscoverMovies = useMemo(() => {
    if (!debouncedQuery) {
      return filteredCuratedMovies;
    }
    const seen = new Set();
    const list = [];
    for (const item of [...filteredCuratedMovies, ...apiMovies]) {
      if (!seen.has(item.imdbID)) {
        seen.add(item.imdbID);
        list.push(item);
      }
    }
    return list;
  }, [debouncedQuery, filteredCuratedMovies, apiMovies]);

  const totalPages = useMemo(() => {
    if (!debouncedQuery) return 1;
    const count = Math.max(combinedDiscoverMovies.length, apiTotalResults);
    return Math.max(1, Math.ceil(count / 10));
  }, [debouncedQuery, combinedDiscoverMovies.length, apiTotalResults]);

  const favoriteIds = useMemo(() => {
    return new Set(favorites.map((item) => item.imdbID));
  }, [favorites]);

  async function handleOpenDetails(movie) {
    setDetailsLoading(true);
    setSelectedMovie(movie);

    const hasKey =
      Boolean(API_KEY) && API_KEY !== "your_actual_omdb_api_key_here";
    if (!hasKey) {
      setDetailsLoading(false);
      return;
    }

    try {
      const url = `https://www.omdbapi.com/?apikey=${encodeURIComponent(
        API_KEY
      )}&i=${encodeURIComponent(movie.imdbID)}&plot=full`;
      const res = await fetch(url);
      const fullData = await res.json();
      if (fullData && fullData.Response === "True") {
        setSelectedMovie((prev) => ({
          ...prev,
          ...fullData,
          Category: prev?.Category || "Sci-Fi & Action",
          Poster:
            fullData.Poster && fullData.Poster !== "N/A"
              ? fullData.Poster
              : prev?.Poster || "N/A",
        }));
        if (fullData.imdbRating && fullData.imdbRating !== "N/A") {
          setRatingsMap((prev) => ({
            ...prev,
            [fullData.imdbID]: fullData.imdbRating,
          }));
        }
      }
    } catch {
      // Keep available details
    } finally {
      setDetailsLoading(false);
    }
  }

  function toggleFavorite(movie) {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.imdbID === movie.imdbID);
      if (exists) {
        return prev.filter((item) => item.imdbID !== movie.imdbID);
      }
      const enriched = {
        ...movie,
        imdbRating: movie.imdbRating || ratingsMap[movie.imdbID] || "N/A",
      };
      return [enriched, ...prev];
    });
  }

  const displayedMovies =
    activeView === "favorites" ? favorites : combinedDiscoverMovies;

  const displayCount =
    activeView === "favorites"
      ? favorites.length
      : debouncedQuery
      ? Math.max(combinedDiscoverMovies.length, apiTotalResults)
      : combinedDiscoverMovies.length;

  return (
    <div className="app-shell">
      <div className="ambient-glow" />

      <header className="top-nav">
        <div className="nav-inner">
          <div className="brand-block">
            <span className="brand-pill">OMDb Cinema Explorer</span>
            <h1 className="brand-title">CineVault</h1>
          </div>

          <div className="view-switch">
            <button
              type="button"
              className={activeView === "discover" ? "tab-btn active" : "tab-btn"}
              onClick={() => setActiveView("discover")}
            >
              Discover
            </button>
            <button
              type="button"
              className={activeView === "favorites" ? "tab-btn active" : "tab-btn"}
              onClick={() => setActiveView("favorites")}
            >
              Favorites <span className="count-chip">{favorites.length}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="main-container">
        <section className="hero-search-card">
          <div className="hero-copy">
            <h2>Dark thrillers, romantic gems, sci-fi & big blockbusters</h2>
            <p>
              Browse curated moods or search any title via OMDb with ratings, full
              synopsis modal, pagination, and personal favorites.
            </p>
          </div>

          <div className="search-field-wrap">
            <input
              type="text"
              className="search-input"
              placeholder="Search movies (e.g., Shutter Island, La La Land, Gone Girl, Dune)..."
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                if (activeView !== "discover") {
                  setActiveView("discover");
                }
              }}
            />
            {searchInput && (
              <button
                type="button"
                className="clear-btn"
                onClick={() => setSearchInput("")}
              >
                Clear
              </button>
            )}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginTop: "16px",
              alignItems: "center",
            }}
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={active ? "tab-btn active" : "page-btn"}
                  style={{ padding: "6px 14px", fontSize: "0.8rem", borderRadius: "999px" }}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveView("discover");
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginTop: "12px",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600 }}>
              Quick picks:
            </span>
            {QUICK_PICKS.map((pick) => (
              <button
                key={pick}
                type="button"
                className="page-btn"
                style={{ padding: "5px 12px", fontSize: "0.78rem", borderRadius: "999px" }}
                onClick={() => {
                  setSearchInput(pick);
                  setActiveView("discover");
                }}
              >
                {pick}
              </button>
            ))}
          </div>
        </section>

        {favorites.length > 0 && (
          <section className="favorites-strip">
            <div className="strip-header">
              <h3>Quick Select from Favorites</h3>
              <button
                type="button"
                className="link-btn"
                onClick={() =>
                  setActiveView(
                    activeView === "favorites" ? "discover" : "favorites"
                  )
                }
              >
                {activeView === "favorites"
                  ? "Back to Discover"
                  : "View All Favorites"}
              </button>
            </div>

            <div className="fav-pills">
              {favorites.map((fav) => (
                <div key={fav.imdbID} className="fav-chip-card">
                  <button
                    type="button"
                    className="fav-select-btn"
                    onClick={() => handleOpenDetails(fav)}
                  >
                    <span className="fav-title">{fav.Title}</span>
                    <span className="fav-year">({fav.Year})</span>
                  </button>
                  <button
                    type="button"
                    className="fav-remove-btn"
                    title="Remove from favorites"
                    onClick={() => toggleFavorite(fav)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeView === "discover" && statusBanner && (
          <div className="info-strip">{statusBanner}</div>
        )}

        {errorMsg && <div className="error-strip">{errorMsg}</div>}

        <section className="results-section">
          <div className="section-heading-row">
            <h2>
              {activeView === "favorites"
                ? "Saved Favorites"
                : debouncedQuery
                ? `Movies matching "${debouncedQuery}"`
                : selectedCategory === "All"
                ? "Featured Movies Collection"
                : `${selectedCategory} Movies`}
            </h2>
            <span className="meta-pill">
              {activeView === "favorites"
                ? `${favorites.length} saved`
                : `${displayCount} title(s)`}
            </span>
          </div>

          {loading && activeView === "discover" && displayedMovies.length === 0 ? (
            <div className="grid-layout">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="skeleton-card" />
              ))}
            </div>
          ) : displayedMovies.length === 0 ? (
            <div className="empty-state">
              {activeView === "favorites"
                ? "No favorites saved yet. Click '+ Favorite' on any movie card to add it here."
                : "No movies found for this filter. Try another mood tab or quick pick."}
            </div>
          ) : (
            <div className="grid-layout">
              {displayedMovies.map((movie) => {
                const isFav = favoriteIds.has(movie.imdbID);
                const rating =
                  ratingsMap[movie.imdbID] || movie.imdbRating || "—";
                const hasPoster =
                  movie.Poster &&
                  movie.Poster !== "N/A" &&
                  !brokenPosters[movie.imdbID];

                return (
                  <article key={movie.imdbID} className="movie-card">
                    <div
                      className="poster-frame"
                      onClick={() => handleOpenDetails(movie)}
                    >
                      {hasPoster ? (
                        <img
                          src={movie.Poster}
                          alt={movie.Title}
                          loading="lazy"
                          onError={() =>
                            setBrokenPosters((prev) => ({
                              ...prev,
                              [movie.imdbID]: true,
                            }))
                          }
                        />
                      ) : (
                        <PosterArt
                          title={movie.Title}
                          year={movie.Year}
                          rating={rating}
                          category={movie.Category}
                        />
                      )}
                      <span className="rating-badge">★ {rating}</span>
                    </div>

                    <div className="card-content">
                      <div className="card-meta">
                        <span>{movie.Year || "N/A"}</span>
                        <span>•</span>
                        <span>
                          {(movie.Category || movie.Type || "movie").toUpperCase()}
                        </span>
                      </div>
                      <h3
                        className="movie-title"
                        onClick={() => handleOpenDetails(movie)}
                      >
                        {movie.Title}
                      </h3>

                      <div className="card-actions">
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => handleOpenDetails(movie)}
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          className={isFav ? "btn-fav saved" : "btn-fav"}
                          onClick={() => toggleFavorite(movie)}
                        >
                          {isFav ? "★ Saved" : "+ Favorite"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {activeView === "discover" && debouncedQuery && totalPages > 1 && (
            <div className="pagination-bar">
              <button
                type="button"
                className="page-btn"
                disabled={page <= 1 || loading}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                ← Previous
              </button>
              <span className="page-indicator">
                Page <strong>{page}</strong> of <strong>{totalPages}</strong>
              </span>
              <button
                type="button"
                className="page-btn"
                disabled={page >= totalPages || loading}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next →
              </button>
            </div>
          )}
        </section>
      </main>

      {selectedMovie && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedMovie(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedMovie(null)}
            >
              ✕
            </button>

            <div className="modal-grid">
              <div className="modal-poster">
                {selectedMovie.Poster &&
                selectedMovie.Poster !== "N/A" &&
                !brokenPosters[selectedMovie.imdbID] ? (
                  <img
                    src={selectedMovie.Poster}
                    alt={selectedMovie.Title}
                    onError={() =>
                      setBrokenPosters((prev) => ({
                        ...prev,
                        [selectedMovie.imdbID]: true,
                      }))
                    }
                  />
                ) : (
                  <PosterArt
                    title={selectedMovie.Title}
                    year={selectedMovie.Year}
                    rating={
                      selectedMovie.imdbRating || ratingsMap[selectedMovie.imdbID]
                    }
                    category={selectedMovie.Category}
                    large
                  />
                )}
              </div>

              <div className="modal-info">
                <span className="modal-year-tag">
                  {selectedMovie.Year} • {selectedMovie.Runtime || "Feature"}
                </span>
                <h2>{selectedMovie.Title}</h2>

                {detailsLoading ? (
                  <p className="modal-loading">
                    Fetching full synopsis & ratings...
                  </p>
                ) : (
                  <>
                    <div className="ratings-row">
                      <span className="rating-pill-lg">
                        IMDb:{" "}
                        {selectedMovie.imdbRating ||
                          ratingsMap[selectedMovie.imdbID] ||
                          "N/A"}{" "}
                        / 10
                      </span>
                      {Array.isArray(selectedMovie.Ratings) &&
                        selectedMovie.Ratings.slice(0, 2).map((r) => (
                          <span key={r.Source} className="rating-pill-sub">
                            {r.Source}: {r.Value}
                          </span>
                        ))}
                    </div>

                    {selectedMovie.Genre && selectedMovie.Genre !== "N/A" && (
                      <p className="detail-line">
                        <strong>Genre:</strong> {selectedMovie.Genre}
                      </p>
                    )}
                    {selectedMovie.Director &&
                      selectedMovie.Director !== "N/A" && (
                        <p className="detail-line">
                          <strong>Director:</strong> {selectedMovie.Director}
                        </p>
                      )}
                    {selectedMovie.Actors && selectedMovie.Actors !== "N/A" && (
                      <p className="detail-line">
                        <strong>Cast:</strong> {selectedMovie.Actors}
                      </p>
                    )}
                    <p className="plot-copy">
                      {selectedMovie.Plot && selectedMovie.Plot !== "N/A"
                        ? selectedMovie.Plot
                        : "Plot summary not available for this title."}
                    </p>
                  </>
                )}

                <div className="modal-actions">
                  <button
                    type="button"
                    className={
                      favoriteIds.has(selectedMovie.imdbID)
                        ? "btn-fav saved"
                        : "btn-fav"
                    }
                    onClick={() => toggleFavorite(selectedMovie)}
                  >
                    {favoriteIds.has(selectedMovie.imdbID)
                      ? "★ Saved in Favorites"
                      : "+ Add to Favorites"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}