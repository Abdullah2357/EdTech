const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const routes = require('./routes'); // We'll create a basic index route later

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('EdTech Platform API is running...');
});

app.use('/api', routes);

module.exports = app;
