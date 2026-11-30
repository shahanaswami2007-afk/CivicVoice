import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to CivicVoice Backend!');
});

// Test API route
app.get('/api/health', (req, res) => {
    res.json({
        message: 'CivicVoice backend is running'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});