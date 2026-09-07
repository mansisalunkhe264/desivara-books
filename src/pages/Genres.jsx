import { Link } from "react-router-dom";
import "../styles/genres.css";

const genres = [
  { name: "Fantasy", icon: "🧙" },
  { name: "Fiction", icon: "📖" },
  { name: "Romance", icon: "❤️" },
  { name: "Mystery", icon: "🕵️" },
  { name: "Thriller", icon: "🔪" },
  { name: "Horror", icon: "👻" },
  { name: "Science Fiction", icon: "🚀" },
  { name: "Adventure", icon: "🏕️" },
  { name: "History", icon: "🏛️" },
  { name: "Biography", icon: "👤" },
  { name: "Self Help", icon: "🌱" },
  { name: "Finance", icon: "💰" },
  { name: "Business", icon: "📈" },
  { name: "Programming", icon: "💻" },
  { name: "Technology", icon: "🖥️" },
  { name: "Productivity", icon: "⏳" },
  { name: "Poetry", icon: "🖋️" },
  { name: "Comics", icon: "🎭" },
  { name: "Children", icon: "🧸" },
  { name: "Cooking", icon: "🍳" }
];

function Genres() {
  return (
    <div className="genres-page">

      <h1>Explore Book Genres</h1>

      <p>
        Choose a genre and discover amazing books.
      </p>

      <div className="genre-container">

        {genres.map((genre) => (

          <Link
            key={genre.name}
            to="/books"
            state={{ genre: genre.name }}
            className="genre-box"
          >

            <div className="genre-icon">
              {genre.icon}
            </div>

            <h2>{genre.name}</h2>

          </Link>

        ))}

      </div>

    </div>
  );
}

export default Genres;