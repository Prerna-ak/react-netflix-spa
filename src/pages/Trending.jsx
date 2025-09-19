import React from 'react'
import movies from '../movies'
import MovieCard from '../components/MovieCard'

function Trending() {
     let trending = movies.filter((data)=>{
        return data.imdb_rating >= 8.2
    })
  return (
    <>
    <div className="flex flex-wrap gap-4 w-[90vw] mx-auto mt-16 justify-center">
        {trending.map((movie) => (
          <MovieCard img={movie.img} slug={movie.slug} />
        ))}
      </div>
    </>
  )
}

export default Trending;