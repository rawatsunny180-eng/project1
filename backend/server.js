require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth.routes');
const farmerRoutes = require('./routes/farmer.routes'); // This handles /api/farmer/*
const companyRoutes = require('./routes/company.routes');

const app = express();
const genAI = new GoogleGenerativeAI(process.env.API_KEY);
// We will move this MSP data to the controller where it's needed.

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/farmer', farmerRoutes);
app.use('/api/company', companyRoutes);

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;

app.post('/api/suggest-crops', async (req, res) => {
  // AI route is fine here
});

// THE DUPLICATE ROUTE HAS BEEN DELETED FROM HERE

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));