import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import "../styles/books.css";

function BookCard({ book }) {

  const [favorite, setFavorite] = useState(false);

  useEffect(() => {

    const favBooks =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorite(favBooks.some(item => item.id === book.id));

  }, [book.id]);

  const toggleFavorite = () => {

    let favBooks =
      JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorite) {

      favBooks = favBooks.filter(item => item.id !== book.id);

    } else {

      favBooks.push(book);

    }

    localStorage.setItem("favorites", JSON.stringify(favBooks));

    setFavorite(!favorite);
  };

  return (

    <div className="book-card">

      <div className="favorite-icon" onClick={toggleFavorite}>

        {favorite ? <FaHeart /> : <FaRegHeart />}

      </div>

      <img src={book.image} alt={book.title} />

      <div className="book-content">

        <span>{book.genre}</span>

        <h2>{book.title}</h2>

        <p>{book.author}</p>

        <h3>⭐ {book.rating}</h3>

        <h1>₹ {book.price}</h1>

        <Link to={`/book/${book.id}`}>

          <button>

            View Details

          </button>

        </Link>

      </div>

    </div>

  );

}

export default BookCard;