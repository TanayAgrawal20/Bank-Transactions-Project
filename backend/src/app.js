const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());
// for saving tokens in the cookies
app.use(cookieParser());


/**
 * Routes
 */
const authRouter = require('./routes/auth.routes');
const accountRouter = require('./routes/account.routes');

/**
 * Use Routes
 */
app.use('/api/auth', authRouter);
app.use('/api/accounts', accountRouter);

module.exports = app;