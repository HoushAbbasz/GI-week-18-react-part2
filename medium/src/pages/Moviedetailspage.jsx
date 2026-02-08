import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

function MovieDetailsPage() {
  // react router hooks

  // get movieId from URL parameter
  const { movieId } = useParams() 

  // for navigation
  const navigate = useNavigate() 

  // state hooks
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // fetch movie details when component mounts or movieId changes
  useEffect(() => {
    const fetchMovieDetails = async () => {
      setLoading(true)
      setError(null)
      
      
      try {
         // make API call to get movie details using the movieId from URL
        const response = await axios.get(`/api/movie/${movieId}`)
        
        if (response.data.success) {
          setMovie(response.data.movie)
        } else {
          setError('Failed to load movie details')
        }
      } catch (err) {
        console.error('Error fetching movie details:', err)
        setError('Failed to load movie details')
      } finally {
        setLoading(false)
      }
    }
  // execute the fetch function and rerun effect when movieId changes
    fetchMovieDetails()
  }, [movieId]) 

    
  // navigates back to search page 
  const handleBackClick = () => {
    navigate('/')
  }

  // show loading message 
  if (loading) {
    return (
      <div className="container">
        <div className="movie-details-container">
          <button className="back-button" onClick={handleBackClick}>
            ← Back to Search
          </button>
          <div className="loading">Loading movie details...</div>
        </div>
      </div>
    )
  }

  // show error if movie not found 
  if (error || !movie) {
    return (
      <div className="container">
        <div className="movie-details-container">
          <button className="back-button" onClick={handleBackClick}>
            ← Back to Search
          </button>
          <div className="error">{error || 'Movie not found'}</div>
        </div>
      </div>
    )
  }

  // generate poster image URL or use placeholder if no poster available
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Poster'

  // generate backdrop image URL or null if not available
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null

  return (
    <div className="container">
      <div className="movie-details-container">
        {backdropUrl && (
          <div 
            className="backdrop"
            style={{ backgroundImage: `url(${backdropUrl})` }}
          >
            <div className="backdrop-overlay"></div>
          </div>
        )}

        <button className="back-button" onClick={handleBackClick}>
          ← Back to Search
        </button>

        <div className="movie-details">
          <div className="movie-poster">
            <img src={posterUrl} alt={movie.title} />
          </div>

          <div className="movie-info">
            <h1>{movie.title}</h1>
            
            {movie.tagline && (
              <p className="tagline">"{movie.tagline}"</p>
            )}

            <div className="movie-meta">
              <span className="rating">⭐ {movie.vote_average?.toFixed(1)}</span>
              <span className="year">
                {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
              </span>
              <span className="runtime">
                {movie.runtime ? `${movie.runtime} min` : 'N/A'}
              </span>
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className="genres">
                {movie.genres.map(genre => (
                  <span key={genre.id} className="genre-tag">
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {movie.overview && (
              <div className="overview">
                <h3>Overview</h3>
                <p>{movie.overview}</p>
              </div>
            )}

            <div className="additional-info">
              {movie.budget > 0 && (
                <div className="info-item">
                  <strong>Budget:</strong> ${movie.budget.toLocaleString()}
                </div>
              )}

              {movie.revenue > 0 && (
                <div className="info-item">
                  <strong>Revenue:</strong> ${movie.revenue.toLocaleString()}
                </div>
              )}

              {movie.production_companies && movie.production_companies.length > 0 && (
                <div className="info-item">
                  <strong>Production:</strong> {movie.production_companies.map(c => c.name).join(', ')}
                </div>
              )}

              {movie.original_language && (
                <div className="info-item">
                  <strong>Language:</strong> {movie.original_language.toUpperCase()}
                </div>
              )}

              {movie.status && (
                <div className="info-item">
                  <strong>Status:</strong> {movie.status}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetailsPage