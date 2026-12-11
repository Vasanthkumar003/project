
// =================================
// CINEBOOK - MOVIE BOOKING SYSTEM
// =================================

const movies = [
    {
        id: 1,
        name: "Avengers: Endgame",
        genre: "Action / Adventure",
        rating: "8.4",
        price: 180,
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    },
    {
        id: 2,
        name: "Interstellar",
        genre: "Sci-Fi / Drama",
        rating: "8.7",
        price: 200,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        id: 3,
        name: "Joker",
        genre: "Crime / Thriller",
        rating: "8.1",
        price: 160,
        image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
    },
    {
        id: 4,
        name: "The Batman",
        genre: "Action / Crime",
        rating: "7.8",
        price: 190,
        image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
    },
    {
        id: 5,
        name: "Spider-Man",
        genre: "Action / Fantasy",
        rating: "8.2",
        price: 180,
        image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"
    },
    {
        id: 6,
        name: "Dune: Part Two",
        genre: "Sci-Fi / Adventure",
        rating: "8.5",
        price: 220,
        image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"
    },
    {
        id: 7,
        name: "Inception",
        genre: "Sci-Fi / Thriller",
        rating: "8.8",
        price: 170,
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
    },
    {
        id: 8,
        name: "Avatar",
        genre: "Fantasy / Adventure",
        rating: "7.9",
        price: 210,
        image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
    }
];

const movieList = document.getElementById("movie-list");
const bookingList = document.getElementById("booking-list");
const searchInput = document.getElementById("searchInput");

// Display movies

function displayMovies(movieArray) {

    movieList.innerHTML = "";

    if (movieArray.length === 0) {
        movieList.innerHTML = "<p>No movies found.</p>";
        return;
    }

    movieArray.forEach(movie => {

        const card = document.createElement("article");
        card.className = "movie-card";

        card.innerHTML = `
            <div class="poster-wrapper">
                <img src="${movie.image}"
                     alt="${movie.name}"
                     class="movie-poster">
                <span class="movie-rating">⭐ ${movie.rating}</span>
            </div>

            <div class="movie-details">
                <h3>${movie.name}</h3>
                <p class="movie-genre">${movie.genre}</p>

                <div class="movie-footer">
                    <span class="movie-price">₹${movie.price}</span>

                    <button class="book-btn"
                        onclick="bookMovie(${movie.id})">
                        Book Now
                    </button>
                </div>
            </div>
        `;

        movieList.appendChild(card);
    });
}

// Search movies

searchInput.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const filteredMovies = movies.filter(movie =>
        movie.name.toLowerCase().includes(searchValue)
    );

    displayMovies(filteredMovies);
});

// Book movie

function bookMovie(movieId) {

    const movie = movies.find(item => item.id === movieId);

    const booking = {
        bookingId: "CB" + Date.now(),
        movieName: movie.name,
        price: movie.price,
        date: new Date().toLocaleDateString("en-IN")
    };

    const bookings = JSON.parse(
        localStorage.getItem("cinebookBookings") || "[]"
    );

    bookings.push(booking);

    localStorage.setItem(
        "cinebookBookings",
        JSON.stringify(bookings)
    );

    alert("Movie added to your bookings!");

    displayBookings();
}

// Display bookings

function displayBookings() {

    const bookings = JSON.parse(
        localStorage.getItem("cinebookBookings") || "[]"
    );

    if (bookings.length === 0) {
        bookingList.innerHTML =
            '<p class="empty-message">Your bookings will appear here.</p>';
        return;
    }

    bookingList.innerHTML = bookings.map(booking => `
        <div class="booking-item">
            <div>
                <h3>${booking.movieName}</h3>
                <p>Booking ID: ${booking.bookingId}</p>
                <p>Date: ${booking.date}</p>
            </div>

            <strong>₹${booking.price}</strong>
        </div>
    `).join("");
}

// Initial loading

displayMovies(movies);
displayBookings();
