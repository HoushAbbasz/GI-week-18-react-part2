import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/Searchbar'

function SearchPage() {
  // hook for navigating between routes 
  const navigate = useNavigate()

  const handleMovieSelect = (movie) => {
    // use react router's navigate to go to movie details page
    navigate(`/movie/${movie.id}`)
  }

  return (
    <div className="container">
      <header>
        <h1>🎬 Movie Search</h1>
        <p className="subtitle">Search for any movie to see its details</p>
      </header>

      <SearchBar onMovieSelect={handleMovieSelect} />
      

    </div>
  )
}

export default SearchPage