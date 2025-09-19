import React from 'react'
import movies from '../movies'
import MovieCard from '../components/MovieCard'

function Bollywood() {
     let bollywood = movies.filter((data)=>{
        return data.industry == "Bollywood"
    })
  return (
    <>
    <div className="flex flex-wrap gap-4 w-[90vw] mx-auto mt-16 justify-center">
        {bollywood.map((movie) => (
          <MovieCard img={movie.img} slug={movie.slug} />
        ))}
      </div>
    </>
  )
}

export default Bollywood;
