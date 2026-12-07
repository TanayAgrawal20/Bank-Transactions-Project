const express = require('express');
const cookieParser = require('cookie-parser');

const authRouter = require('./routes/auth.routes');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());
// for saving tokens in the cookies
app.use(cookieParser());

app.use('/api/auth', authRouter);

module.exports = app;