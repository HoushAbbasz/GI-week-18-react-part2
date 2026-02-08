import { useState, useRef, useEffect } from 'react'
import axios from 'axios'

function SearchBar({ onMovieSelect }) {
  const [query, setQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)
  const searchRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleInputChange = async (e) => {
    const value = e.target.value
    setQuery(value)

    if (!value.trim()) {
      setSearchResults([])
      setShowResults(false)
      return
    }

    setLoading(true)
    try {
      const response = await axios.get('/api/search', {
        params: { query: value }
      })
      
      if (response.data.success) {
        setSearchResults(response.data.results)
        setShowResults(true)
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMovieClick = (movie) => {
    setQuery('')
    setShowResults(false)
    setSearchResults([])
    onMovieSelect(movie)
  }

  const getPosterUrl = (posterPath) => {
    return posterPath
      ? `https://image.tmdb.org/t/p/w200${posterPath}`
      : 'https://via.placeholder.com/200x300?text=No+Poster'
  }

  return (
    <div className="search-box" ref={searchRef}>
      <div className="search-input-wrapper">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Search for a movie..."
          autoComplete="off"
        />
      </div>

      {loading && (
        <div className="search-results">
          <div className="loading-results">Searching...</div>
        </div>
      )}

      {showResults && !loading && searchResults.length > 0 && (
        <div className="search-results">
          {searchResults.map((movie) => (
            <div
              key={movie.id}
              className="search-result-item"
              onClick={() => handleMovieClick(movie)}
            >
              <img
                src={getPosterUrl(movie.poster_path)}
                alt={movie.title}
                className="search-result-poster"
              />
              <div className="search-result-info">
                <h4>{movie.title}</h4>
                <p className="search-result-year">
                  {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                </p>
                {movie.vote_average > 0 && (
                  <p className="search-result-rating">⭐ {movie.vote_average.toFixed(1)}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showResults && !loading && searchResults.length === 0 && query.trim() && (
        <div className="search-results">
          <div className="no-results">No movies found</div>
        </div>
      )}
    </div>
  )
}

export default SearchBar