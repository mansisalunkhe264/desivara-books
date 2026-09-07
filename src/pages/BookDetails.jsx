import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import books from "../data/books";
import "../styles/details.css";

function BookDetails() {
  const { id } = useParams();

  const book = books.find((item) => item.id === Number(id));

  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    if (!book) return;

    const favBooks =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorite(
      favBooks.some((item) => item.id === book.id)
    );
  }, [book]);

  if (!book) {
    return (
      <div className="not-found">
        <h1>Book Not Found</h1>

        <Link to="/books">
          <button>Go Back</button>
        </Link>
      </div>
    );
  }

  const toggleFavorite = () => {
    let favBooks =
      JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorite) {
      favBooks = favBooks.filter(
        (item) => item.id !== book.id
      );
    } else {
      favBooks.push(book);
    }

    localStorage.setItem(
      "favorites",
      JSON.stringify(favBooks)
    );

    setFavorite(!favorite);
  };

  const relatedBooks = books.filter(
    (item) =>
      item.genre === book.genre &&
      item.id !== book.id
  );

  return (
    <div className="details-page">

      <div className="details-container">

        <div className="details-image">

          <img
            src={book.image}
            alt={book.title}
          />

        </div>

        <div className="details-content">

          <span className="genre">
            {book.genre}
          </span>

          <h1>{book.title}</h1>

          <h3>{book.author}</h3>

          <div className="rating">
            ⭐ {book.rating}
          </div>

          <div className="price">
            ₹ {book.price}
          </div>

          <p className="description">
            {book.description}
          </p>

          <div className="buttons">

            <button className="buy-btn">
              Buy Now
            </button>

            <button
              className="fav-btn"
              onClick={toggleFavorite}
            >
              {favorite
                ? "❤️ Remove Favorite"
                : "🤍 Add to Favorites"}
            </button>

          </div>

          <Link
            to="/books"
            style={{
              display: "inline-block",
              marginTop: "25px",
              color: "#D97706",
              fontWeight: "600"
            }}
          >
            ← Back to Books
          </Link>

        </div>

      </div>

      <section className="related">

        <h2>Related Books</h2>

        <div className="related-grid">

          {relatedBooks.length > 0 ? (

            relatedBooks.map((item) => (

              <div
                key={item.id}
                className="related-card"
              >

                <img
                  src={item.image}
                  alt={item.title}
                />

                <h3>{item.title}</h3>

                <p>{item.author}</p>

                <Link to={`/book/${item.id}`}>
                  <button>
                    View Details
                  </button>
                </Link>

              </div>

            ))

          ) : (

            <p>No related books available.</p>

          )}

        </div>

      </section>

    </div>
  );
}

export default BookDetails;