/**
 * HealthFlow Backend — Simple Express server
 *
 * Deploy this on Render.com (free tier):
 *   1. Create new Web Service → connect GitHub repo
 *   2. Root directory: backend/
 *   3. Build: npm install
 *   4. Start: node server.js
 *
 * Then update BASE_URL in /backend/api.ts
 */

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory store (replace with a real DB like MongoDB/Supabase for production)
// For demo purposes: single-user flow
let savedProgress = null;

/**
 * POST /progress
 * Body: ProgressRecord
 */
app.post('/progress', (req, res) => {
  try {
    savedProgress = req.body;
    res.status(200).json({ success: true, updatedAt: savedProgress.updatedAt });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save progress' });
  }
});

/**
 * GET /progress
 */
app.get('/progress', (req, res) => {
  if (!savedProgress) {
    return res.status(404).json({ error: 'No progress found' });
  }
  res.status(200).json(savedProgress);
});

/**
 * DELETE /progress
 */
app.delete('/progress', (req, res) => {
  savedProgress = null;
  res.status(200).json({ success: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`HealthFlow backend running on port ${PORT}`);
});
