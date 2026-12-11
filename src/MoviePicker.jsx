import { useState } from "react";
import { movies } from "./movies";

export default function MoviePicker() {
  const [index, setIndex] = useState(0);
  const [showplot, setShowPlot] = useState(false);

  function handleMovies() {
    setIndex((index + 1) % movies.length);
  }
  function handlePreview() {
    if (index === 0) {
      setIndex(movies.length - 1);
    } else {
      setIndex(index - 1);
    }
  }
  function handlePlot() {
    setShowPlot(!showplot);
  }
  function randomPicker() {
    const ran = Math.floor(Math.random() * movies.length);
    setIndex(ran);
  }
  const movie = movies[index];

  return (
    <>
      <h3>
        ({index + 1} of {movies.length})
      </h3>
      <h2>
        <i>{movie.title}</i>
      </h2>
      <h3>{movie.genre}</h3>
      <button onClick={handlePlot} type="button">
        {showplot ? "Hide Plot" : "Show Plot"}
      </button>
      {showplot && <h3>{movie.plot}</h3>}
      <h4>{movie.rating}</h4>
      <div>
        <button onClick={handleMovies} type="button">
          {" "}
          Next Movie
        </button><br />
        <button onClick={handlePreview} type="button">
          Preview
        </button><br />
        <button onClick={randomPicker} type="button">
          Surprise Me
        </button>
      </div>
    </>
  );
}
