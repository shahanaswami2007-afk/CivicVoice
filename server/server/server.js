import dns from 'node:dns'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import mongoose from 'mongoose'
import dotenv from 'dotenv'

import userRoutes from './routes/userRoutes.js'
import taskRoutes from './routes/taskRoutes.js'
import errorMiddleware from './middleware/errorMiddleware.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Fix MongoDB DNS connection
dns.setServers(['1.1.1.1', '8.8.8.8'])

// Security and middleware
app.use(helmet())
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to CivicVoice Backend!')
})

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'CivicVoice backend is running' })
})

// API routes
app.use('/api/users', userRoutes)
app.use('/api/tasks', taskRoutes)

// Handle routes that do not exist
app.use((req, res, next) => {
  const error = new Error('Route not found')
  error.statusCode = 404
  next(error)
})

// Global error middleware
app.use(errorMiddleware)

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully')

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.log('MongoDB connection failed:', error.message)
  })