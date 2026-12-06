const movie = document.getElementById("movie");
const playButton = document.getElementById("playButton");

playButton.addEventListener("click", function () {
  movie.currentTime = 0;
  movie.play();

  playButton.textContent = "▶ Play Again";
});