require('dotenv').config();

const express = require('express');
const cors = require('cors');

const mongoose = require('mongoose');
const routes = require('./routes/routes');

const mongoString = process.env.MONGO_URI;

mongoose.connect(mongoString);
const database = mongoose.connection;

database.on('error', (error) =>{
    console.log(error)
});

database.once('connected', () =>{
    console.log('Database Connected');
});

const app = express();
app.use(cors());
app.use(express.json());

app.use('/app', routes);

app.listen(3000, () =>{
    console.log(`Server Started at ${3000}`)
});