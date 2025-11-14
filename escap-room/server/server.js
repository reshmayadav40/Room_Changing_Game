// server/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Progress = require('../models/progress');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"));

app.post('/progress', async (req, res) => {
  const { username, score } = req.body;
  await Progress.findOneAndUpdate(
    { username },
    {score },
    { upsert: true }
  );
  res.send({ message: 'Progress saved!' });
});

app.get('/resume/:username', async (req, res) => {
  const progress = await Progress.findOne({ username: req.params.username });
  res.send(progress || {});
});

app.get('/leaderboard', async (req, res) => {
  const top = await Progress.find().sort({ score: -1 }).limit(5);
  res.send(top);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
