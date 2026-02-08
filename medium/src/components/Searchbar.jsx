import { useState, useRef, useEffect } from 'react'
import axios from 'axios'

function SearchBar({ onMovieSelect }) {
  // state management 
  const [query, setQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)

  const searchRef = useRef(null)

  // handles clicking outside of the seach box to close results 
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  // handles the input changing and gets a response from the API call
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

  // handles a movie being clicked on 
  const handleMovieClick = (movie) => {
    setQuery('')
    setShowResults(false)
    setSearchResults([])
    onMovieSelect(movie) 
  }

  const getPosterUrl = (posterPath) =>
    posterPath
      ? `https://image.tmdb.org/t/p/w200${posterPath}`
      : '/no-poster.png'

  return (
    <div className='container'>
    <div className="search-box" ref={searchRef}>
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder="Search for a movie..."
        autoComplete="off"
      />

      {loading && <div className="search-results">Searching...</div>}

      {showResults && searchResults.map(movie => (
        <div
          key={movie.id}
          className="search-result-item"
          onClick={(e) => {
            e.stopPropagation()
            handleMovieClick(movie)
          }}
        >
          <img src={getPosterUrl(movie.poster_path)} alt={movie.title} />
          <div>
            <h4>{movie.title}</h4>
          </div>
        </div>
      ))}
    </div>
    </div>
  )
}

export default SearchBar
