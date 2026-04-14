const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const { connectDatabase } = require('./config/db')
const menuRoutes = require('./routes/menuRoutes')
const orderRoutes = require('./routes/orderRoutes')
const authRoutes = require('./routes/authRoutes')
const adminRoutes = require('./routes/adminRoutes')
const { errorHandler } = require('./middlewares/errorHandler')

dotenv.config()

const app = express()
const PORT = Number(process.env.PORT || 5000)

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  return res.status(200).json({ message: 'Backend is running' })
})

app.use('/api/menu-items', menuRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)

app.use(errorHandler)

connectDatabase((databaseError) => {
  if (databaseError) {
    console.error('Database connection failed:', databaseError.message)
    process.exit(1)
  }

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
  })
})
