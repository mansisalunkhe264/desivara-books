import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  return (
    <>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="overlay">

          <div className="hero-content">

            <h1>Discover Your Next Favorite Book</h1>

            <p>
              Desivara helps readers explore books across every genre,
              discover new authors, read summaries, and find books worth reading.
            </p>

            <div className="hero-buttons">

              <Link to="/books">
                <button className="primary-btn">
                  Explore Library
                </button>
              </Link>

              <Link to="/genres">
                <button className="secondary-btn">
                  Browse Genres
                </button>
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="stats">

        <div className="stat-card">

          <h1>60+</h1>

          <p>Books</p>

        </div>

        <div className="stat-card">

          <h1>20+</h1>

          <p>Genres</p>

        </div>

        <div className="stat-card">

          <h1>1000+</h1>

          <p>Readers</p>

        </div>

        <div className="stat-card">

          <h1>4.9★</h1>

          <p>Average Rating</p>

        </div>

      </section>

      {/* FEATURED BOOKS */}

      <section className="featured">

        <div className="section-title">

          <h2>Editor's Choice</h2>

          <p>
            Carefully selected books loved by readers around the world.
          </p>

        </div>

        <div className="book-grid">

          <div className="book-card">

            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500"
              alt="Atomic Habits"
            />

            <h3>Atomic Habits</h3>

            <p>James Clear</p>

            <span>⭐ 4.9</span>

            <Link to="/book/1">
              <button>Discover</button>
            </Link>

          </div>

          <div className="book-card">

            <img
              src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500"
              alt="Deep Work"
            />

            <h3>Deep Work</h3>

            <p>Cal Newport</p>

            <span>⭐ 4.8</span>

            <Link to="/book/2">
              <button>Discover</button>
            </Link>

          </div>

          <div className="book-card">

            <img
              src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=500"
              alt="The Alchemist"
            />

            <h3>The Alchemist</h3>

            <p>Paulo Coelho</p>

            <span>⭐ 4.8</span>

            <Link to="/book/3">
              <button>Discover</button>
            </Link>

          </div>

        </div>

      </section>

      {/* TRENDING */}

      <section className="trending">

        <div className="section-title">

          <h2>🔥 Trending This Week</h2>

          <p>
            Readers are loving these books right now.
          </p>

        </div>

        <div className="trend-grid">

          <div className="trend-card">
            <h3>Harry Potter</h3>
            <p>Fantasy</p>
          </div>

          <div className="trend-card">
            <h3>Rich Dad Poor Dad</h3>
            <p>Finance</p>
          </div>

          <div className="trend-card">
            <h3>Clean Code</h3>
            <p>Programming</p>
          </div>

          <div className="trend-card">
            <h3>Dune</h3>
            <p>Science Fiction</p>
          </div>

        </div>

      </section>

      {/* GENRES */}

      <section className="genres">

        <div className="section-title">

          <h2>Explore Genres</h2>

          <p>
            Find books that match your interests.
          </p>

        </div>

        <div className="genre-grid">

          <div className="genre-card">📖 Fiction</div>

          <div className="genre-card">❤️ Romance</div>

          <div className="genre-card">🚀 Science Fiction</div>

          <div className="genre-card">🧙 Fantasy</div>

          <div className="genre-card">🔎 Mystery</div>

          <div className="genre-card">👻 Horror</div>

          <div className="genre-card">💻 Programming</div>

          <div className="genre-card">💰 Finance</div>

          <div className="genre-card">🌱 Self Help</div>

          <div className="genre-card">🏛 History</div>

          <div className="genre-card">🎭 Comics</div>

          <div className="genre-card">🍳 Cooking</div>

        </div>

      </section>

      {/* WHY DESIVARA */}

      <section className="why">

        <div className="section-title">

          <h2>Why Choose Desivara?</h2>

        </div>

        <div className="why-grid">

          <div className="why-card">

            <h3>📚 Discover Great Books</h3>

            <p>
              Explore books from every genre in one place.
            </p>

          </div>

          <div className="why-card">

            <h3>📝 Read Summaries</h3>

            <p>
              Learn what every book is about before reading it.
            </p>

          </div>

          <div className="why-card">

            <h3>❤️ Save Favorites</h3>

            <p>
              Build your own reading collection using Favorites.
            </p>

          </div>

        </div>

      </section>

      {/* REVIEWS */}

      <section className="reviews">

        <div className="section-title">

          <h2>What Readers Say</h2>

        </div>

        <div className="review-grid">

          <div className="review-card">

            <h3>⭐⭐⭐⭐⭐</h3>

            <p>
              "Desivara helped me discover books that completely changed my reading habits."
            </p>

            <h4>— Priya</h4>

          </div>

          <div className="review-card">

            <h3>⭐⭐⭐⭐⭐</h3>

            <p>
              "The clean design and book summaries make it easy to choose my next read."
            </p>

            <h4>— Rahul</h4>

          </div>

          <div className="review-card">

            <h3>⭐⭐⭐⭐⭐</h3>

            <p>
              "One of the best book discovery websites I've used."
            </p>

            <h4>— Sneha</h4>

          </div>

        </div>

      </section>

      {/* NEWSLETTER */}

      <section className="newsletter">

        <h2>Join the Desivara Community</h2>

        <p>
          Stay updated with new books, recommendations, and trending reads.
        </p>

        <div className="newsletter-box">

          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>
            Subscribe
          </button>

        </div>

      </section>

    </>
  );
}

export default Home;