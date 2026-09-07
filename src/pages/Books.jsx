import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import books from "../data/books";
import BookCard from "../components/BookCard";
import "../styles/books.css";

function Books() {

  const location = useLocation();

  const [search, setSearch] = useState("");

  const [genre, setGenre] = useState("All");

  const genres = [
    "All",
    ...new Set(books.map((book) => book.genre)),
  ];

  useEffect(() => {

    if (location.state?.genre) {
      setGenre(location.state.genre);
    }

  }, [location]);

  const filteredBooks = books.filter((book) => {

    const searchMatch = book.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const genreMatch =
      genre === "All" || book.genre === genre;

    return searchMatch && genreMatch;

  });

  return (

    <div className="books-page">

      <h1>Explore Books</h1>

      <div className="filters">

        <input
          type="text"
          placeholder="Search Books..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={genre}
          onChange={(e) =>
            setGenre(e.target.value)
          }
        >

          {genres.map((item) => (

            <option
              key={item}
              value={item}
            >
              {item}
            </option>

          ))}

        </select>

      </div>

      <div className="books-grid">

        {filteredBooks.length > 0 ? (

          filteredBooks.map((book) => (

            <BookCard
              key={book.id}
              book={book}
            />

          ))

        ) : (

          <h2>No Books Found</h2>

        )}

      </div>

    </div>

  );

}

export default Books;