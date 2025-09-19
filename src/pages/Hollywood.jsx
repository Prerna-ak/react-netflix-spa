import React from 'react'
import movies from '../movies'
import MovieCard from '../components/MovieCard'

function Hollywood() {
     let hollywood = movies.filter((data)=>{
        return data.industry == "Hollywood"
    })
  return (
    <>
    <div className="flex flex-wrap gap-4 w-[90vw] mx-auto mt-16 justify-center">
        {hollywood.map((movie) => (
          <MovieCard img={movie.img} slug={movie.slug} />
        ))}
      </div>
    </>
  )
}

export default Hollywood;
