import React from "react";
import movies from "../movies";
import MovieCard from "../components/MovieCard";


function Home() {
  return (
    <>
      <div className="flex flex-wrap gap-4 w-[90vw] mx-auto mt-16 justify-center">
        {movies.map((movie) => (
          <MovieCard key={movie.id} img={movie.img} slug={movie.slug} />
        ))}
      </div>
    </>
  );
}

export default Home;
