import { Routes, Route } from 'react-router-dom'
import SearchPage from './pages/Searchpage'
import MovieDetailsPage from './pages/Moviedetailspage'
import './App.css'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/movie/:movieId" element={<MovieDetailsPage />} />
      </Routes>
    </div>
  )
}

export default App
