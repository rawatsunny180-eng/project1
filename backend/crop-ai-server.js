const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const port = 5002;

app.use(cors());
app.use(express.json());

if (!process.env.API_KEY) {
  console.error("FATAL ERROR: API_KEY is not found in the .env file.");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(process.env.API_KEY);

app.post('/api/suggest-crops', async (req, res) => {
  try {
    console.log("Request received at /api/suggest-crops");
    const { state, soilType, phValue, climate } = req.body;

    const prompt = `You are an expert agricultural advisor for Indian farming. Based on: State: "${state}", Soil Type: "${soilType}", pH: ${phValue}, and Climate: "${climate}", recommend the top 3 crops. For each crop, give a short reason. Return the response ONLY as a valid JSON array of objects.`;

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // FIX: Clean the markdown formatting before parsing
    const cleanedText = text.replace('```json', '').replace('```', '').trim();
    
    console.log("Successfully got response from AI. Sending to frontend.");
    res.json(JSON.parse(cleanedText));

  } catch (error)
 {
    console.error("--- AI SERVER ERROR ---:", error);
    res.status(500).json({ error: "The AI server encountered an error." });
  }
});

app.listen(port, () => {
  console.log(`AI Backend Server is running successfully on http://localhost:${port}`);
});