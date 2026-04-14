const getAdminToken = () => {
  if (process.env.ADMIN_TOKEN) {
    return process.env.ADMIN_TOKEN
  }
  return Buffer.from(`${process.env.ADMIN_USERNAME}:${process.env.ADMIN_PASSWORD}`).toString('base64')
}

const adminLogin = (req, res) => {
  const { username, password } = req.body
  const expectedUsername = process.env.ADMIN_USERNAME
  const expectedPassword = process.env.ADMIN_PASSWORD

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' })
  }

  if (username !== expectedUsername || password !== expectedPassword) {
    return res.status(401).json({ message: 'Invalid admin credentials' })
  }

  return res.status(200).json({
    message: 'Login successful',
    data: {
      token: getAdminToken(),
    },
  })
}

module.exports = { adminLogin, getAdminToken }
