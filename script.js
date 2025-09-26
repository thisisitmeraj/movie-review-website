let movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", description: "A mind-bending thriller.", poster: "assets/movie-posters/inception.jpg", reviews: [] },
  { id: 2, title: "The Dark Knight", genre: "Action", description: "Batman vs Joker.", poster: "assets/movie-posters/dark-knight.jpg", reviews: [] },
  { id: 3, title: "La La Land", genre: "Romance", description: "A love story with music.", poster: "assets/movie-posters/la-la-land.jpg", reviews: [] }
];

// Render movies
function renderMovies(list) {
  $("#movieList").empty();
  list.forEach(movie => {
    let reviewsHtml = movie.reviews.map(r => `
      <div class="review"><strong>${"⭐".repeat(r.rating)}</strong> - ${r.comment}</div>
    `).join("");
    $("#movieList").append(`
      <div class="col-md-4">
        <div class="card movie-card h-100">
          <img src="${movie.poster}" class="card-img-top" alt="${movie.title}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${movie.title}</h5>
            <p class="card-text">${movie.description}</p>
            <p><span class="badge bg-warning text-dark">${movie.genre}</span></p>
            <h6>User Reviews:</h6>
            <div>${reviewsHtml || "<em>No reviews yet</em>"}</div>
            <button class="btn btn-warning mt-auto fw-bold" onclick="openReviewForm(${movie.id})">Add Review</button>
          </div>
        </div>
      </div>
    `);
  });
}

// Open review modal
function openReviewForm(id) {
  $("#movieId").val(id);
  $("#rating").val(""); // reset rating
  $(".star-rating i").removeClass("selected");
  $("#reviewModal").modal("show");
}

// Handle star click
$(document).on("click", ".star-rating i", function () {
  let value = $(this).data("value");
  $("#rating").val(value);
  $(".star-rating i").removeClass("selected");
  $(this).prevAll().addBack().addClass("selected");
});

// Handle review submission
$("#reviewForm").submit(function(e) {
  e.preventDefault();
  let id = $("#movieId").val();
  let rating = $("#rating").val();
  let comment = $("#comment").val();

  let movie = movies.find(m => m.id == id);
  movie.reviews.push({ rating, comment });

  $("#reviewModal").modal("hide");
  $("#reviewForm")[0].reset();
  renderMovies(movies);
});

// Search functionality
$("#searchBar").on("keyup", function() {
  let value = $(this).val().toLowerCase();
  let filtered = movies.filter(m => m.title.toLowerCase().includes(value) || m.genre.toLowerCase().includes(value));
  renderMovies(filtered);
});

// Initial render
$(document).ready(() => {
  renderMovies(movies);
});
