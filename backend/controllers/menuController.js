const { db } = require('../config/db')

const getMenuItems = (req, res, next) => {
  const query = `
    SELECT m.id, m.name, m.description, c.name AS category, m.price
    FROM menu_items m
    INNER JOIN categories c ON c.id = m.category_id
    WHERE m.is_available = 1
    ORDER BY c.name, m.id
  `
  db.query(query, (error, rows) => {
    if (error) {
      return next(error)
    }

    return res.status(200).json({
      message: 'Menu fetched successfully',
      data: rows,
    })
  })
}

const getRestaurantSettings = (req, res, next) => {
  const query = 'SELECT table_count AS tableCount FROM settings ORDER BY id LIMIT 1'
  db.query(query, (error, rows) => {
    if (error) {
      return next(error)
    }

    return res.status(200).json({
      message: 'Settings fetched successfully',
      data: rows[0] || { tableCount: 20 },
    })
  })
}

module.exports = { getMenuItems, getRestaurantSettings }
