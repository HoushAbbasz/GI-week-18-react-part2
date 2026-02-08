import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = '7c403952ffb72c51164d3bb9db422ac6';
const BASE_URL = 'https://api.themoviedb.org/3';

app.use(express.json());

// Search for movies
app.get('/api/search', async (req, res) => {
    try {
        const { query } = req.query;
        
        if (!query) {
            return res.status(400).json({ error: 'Query parameter is required' });
        }

        const response = await axios.get(`${BASE_URL}/search/movie`, {
            params: {
                api_key: API_KEY,
                query: query,
                language: 'en-US',
                page: 1
            }
        });

        res.json({
            success: true,
            results: response.data.results.slice(0, 8)
        });
    } catch (error) {
        console.error('Search error:', error.message);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to search movies' 
        });
    }
});


// Get movie details
app.get('/api/movie/:movieId', async (req, res) => {
    try {
        const { movieId } = req.params;

        const response = await axios.get(`${BASE_URL}/movie/${movieId}`, {
            params: {
                api_key: API_KEY,
                language: 'en-US'
            }
        });

        res.json({
            success: true,
            movie: response.data
        });
    } catch (error) {
        console.error('Movie details error:', error.message);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to fetch movie details' 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});