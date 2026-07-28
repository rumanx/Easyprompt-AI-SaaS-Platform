import 'dotenv/config';
import express from 'express';
import cors from 'cors';

// Import route handlers
import aiRoutes from './routes/aiRoutes.js';
import userRoutes from './routes/userRoutes.js';

// Initialize Express app
const app = express();

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

// Middleware setup
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('This website is not allowed to call the API.'));
  },
}));
app.use(express.json()); // Parse JSON request bodies

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'EasyPrompt API is running' });
});

// --- API Routes ---
// All AI-related routes are prefixed with /api/ai
app.use('/api/ai', aiRoutes);

// All user-related routes are prefixed with /api/user
app.use('/api/user', userRoutes);

app.use((error, req, res, next) => {
  if (error?.name === 'MulterError' && error.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ success: false, message: 'The file must be 10 MB or smaller.' });
  }

  if (error) {
    console.error(error.message);
    return res.status(400).json({ success: false, message: error.message || 'Request could not be processed.' });
  }

  next();
});

// --- Server Initialization ---
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
