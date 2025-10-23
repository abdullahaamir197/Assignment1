require('dotenv').config();
const express = require('express');
const connectDB = require('./db');

const app = express();
app.use(express.json());

// Connect to DB
connectDB();

// Routes
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const authRoutes = require('./routes/auth');
const campaignRoutes = require('./routes/campaigns');
const creativeRoutes = require('./routes/creatives');

app.use('/api/auth', authRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/creatives', creativeRoutes);

// Basic error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
