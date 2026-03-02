require('dotenv').config()
const compression = require('compression')
const express = require('express')
const { default: helmet } = require('helmet')
const morgan = require('morgan')
const { ErrorResponse } = require('./core/error.response')
const app = express()

// --- 1. Init Middlewares ---
app.use(morgan('dev'))     // Logger
app.use(helmet())          // Security headers
app.use(compression())     // Gzip compression
app.use(express.json())    // Parse JSON bodies
app.use(express.urlencoded({ // Parse URL-encoded bodies
    extended: true
}))

// --- 2. Init DB ---
require('./dbs/init.mongodb')

// --- 3. Init Routes ---
app.use('/', require('./routes/index'))

// --- 4. Error Handling ---

// 4.1. Handle 404 Not Found
app.use((req, res, next) => {
    const error  = new ErrorResponse('Not Found')
    error.status = 404
    next(error)
})

// 4.2. Global Error Handler
app.use((error, req, res, next) => {
    const statusCode = error.status || 500
    
    // Log error ra console để dev dễ debug (tùy chọn)
    console.error(`[ERROR] ${statusCode} - ${error.message}`)

    return res.status(statusCode).json({
        status: 'error',
        code: statusCode,
        message: error.message || 'Internal Server Error',
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    })
})

module.exports = app