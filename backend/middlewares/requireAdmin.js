const { getAdminToken } = require('../controllers/authController')

const requireAdmin = (req, res, next) => {
  const header = req.headers.authorization || ''
  const [scheme, token] = header.split(' ')

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  if (token !== getAdminToken()) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  return next()
}

module.exports = { requireAdmin }
