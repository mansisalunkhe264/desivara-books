import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";

function Favorites() {

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {

    const data =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(data);

  }, []);

  return (

    <div className="books-page">

      <h1>My Favorite Books ❤️</h1>

      {

        favorites.length === 0 ?

        (

          <h2
            style={{
              textAlign:"center",
              marginTop:"50px"
            }}
          >

            No Favorite Books Yet

          </h2>

        )

        :

        (

          <div className="books-grid">

            {

              favorites.map(book => (

                <BookCard

                  key={book.id}

                  book={book}

                />

              ))

            }

          </div>

        )

      }

    </div>

  );

}

export default Favorites;