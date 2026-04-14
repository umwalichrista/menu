const { db } = require('../config/db')

const getDashboardData = (req, res, next) => {
  const ordersQuery = `
    SELECT id, table_number AS tableNumber, status, total_amount AS totalAmount, created_at AS createdAt
    FROM orders
    ORDER BY created_at DESC
    LIMIT 100
  `
  const categoriesQuery = 'SELECT id, name FROM categories ORDER BY name'
  const itemsQuery = `
    SELECT m.id, m.name, m.description, m.price, m.is_available AS isAvailable, c.id AS categoryId, c.name AS category
    FROM menu_items m
    INNER JOIN categories c ON c.id = m.category_id
    ORDER BY c.name, m.name
  `
  const settingsQuery = 'SELECT table_count AS tableCount FROM settings ORDER BY id LIMIT 1'

  db.query(ordersQuery, (ordersError, ordersRows) => {
    if (ordersError) return next(ordersError)
    db.query(categoriesQuery, (categoriesError, categoriesRows) => {
      if (categoriesError) return next(categoriesError)
      db.query(itemsQuery, (itemsError, itemsRows) => {
        if (itemsError) return next(itemsError)
        db.query(settingsQuery, (settingsError, settingsRows) => {
          if (settingsError) return next(settingsError)
          return res.status(200).json({
            message: 'Admin dashboard data loaded',
            data: {
              orders: ordersRows,
              categories: categoriesRows,
              menuItems: itemsRows,
              settings: settingsRows[0] || { tableCount: 20 },
            },
          })
        })
      })
    })
  })
}

const updateOrderStatus = (req, res, next) => {
  const orderId = Number(req.params.id)
  const { status } = req.body
  const allowed = ['accepted', 'cancelled']

  if (!allowed.includes(status)) {
    return res.status(400).json({ message: 'Invalid status' })
  }

  const query = 'UPDATE orders SET status = ? WHERE id = ?'
  db.query(query, [status, orderId], (error, result) => {
    if (error) return next(error)
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order not found' })
    }
    return res.status(200).json({ message: 'Order status updated' })
  })
}

const updateTableCount = (req, res, next) => {
  const { tableCount } = req.body
  const parsed = Number(tableCount)
  if (!parsed || parsed < 1) {
    return res.status(400).json({ message: 'tableCount must be greater than 0' })
  }

  const query = 'UPDATE settings SET table_count = ? WHERE id = (SELECT id FROM (SELECT id FROM settings ORDER BY id LIMIT 1) temp)'
  db.query(query, [parsed], (error, result) => {
    if (error) return next(error)
    if (result.affectedRows === 0) {
      return db.query('INSERT INTO settings (table_count) VALUES (?)', [parsed], (insertError) => {
        if (insertError) return next(insertError)
        return res.status(200).json({ message: 'Table count updated' })
      })
    }
    return res.status(200).json({ message: 'Table count updated' })
  })
}

const createCategory = (req, res, next) => {
  const { name } = req.body
  if (!name || !name.trim()) {
    return res.status(400).json({ message: 'Category name is required' })
  }

  const query = 'INSERT INTO categories (name) VALUES (?)'
  db.query(query, [name.trim()], (error, result) => {
    if (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ message: 'Category already exists' })
      }
      return next(error)
    }
    return res.status(201).json({ message: 'Category created', data: { id: result.insertId } })
  })
}

const createMenuItem = (req, res, next) => {
  const { name, description, price, categoryId } = req.body
  if (!name || !description || !price || !categoryId) {
    return res.status(400).json({ message: 'name, description, price, and categoryId are required' })
  }

  const query = 'INSERT INTO menu_items (name, description, category_id, price, is_available) VALUES (?, ?, ?, ?, 1)'
  db.query(query, [name.trim(), description.trim(), Number(categoryId), Number(price)], (error, result) => {
    if (error) return next(error)
    return res.status(201).json({ message: 'Menu item created', data: { id: result.insertId } })
  })
}

const toggleMenuItemAvailability = (req, res, next) => {
  const itemId = Number(req.params.id)
  const { isAvailable } = req.body
  const query = 'UPDATE menu_items SET is_available = ? WHERE id = ?'
  db.query(query, [isAvailable ? 1 : 0, itemId], (error, result) => {
    if (error) return next(error)
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Menu item not found' })
    }
    return res.status(200).json({ message: 'Item availability updated' })
  })
}

module.exports = {
  getDashboardData,
  updateOrderStatus,
  updateTableCount,
  createCategory,
  createMenuItem,
  toggleMenuItemAvailability,
}
