import 'dotenv/config';
import express from 'express';
import cors from 'cors';

// Import configuration initializers
import connectCloudinary from './configs/cloudinary.js';

// Import route handlers
import aiRoutes from './routes/aiRoutes.js';
import userRoutes from './routes/userRoutes.js';

// Initialize Express app
const app = express();

// Middleware setup
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON request bodies

// --- Connect to External Services ---
// This is a crucial step. It configures Cloudinary with your API keys.
connectCloudinary();

// --- API Routes ---
// All AI-related routes are prefixed with /api/ai
app.use('/api/ai', aiRoutes);

// All user-related routes are prefixed with /api/user
app.use('/api/user', userRoutes);

// --- Server Initialization ---
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});