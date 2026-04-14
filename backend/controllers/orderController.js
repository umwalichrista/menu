const { db } = require('../config/db')

const createOrder = (req, res, next) => {
  const { tableNumber, items } = req.body

  if (!tableNumber || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'tableNumber and items are required' })
  }

  const invalidQuantity = items.some((item) => !item.menuItemId || item.quantity <= 0)
  if (invalidQuantity) {
    return res.status(400).json({ message: 'Each item must have a valid menuItemId and quantity' })
  }

  const itemIds = [...new Set(items.map((item) => Number(item.menuItemId)))]
  const menuQuery = 'SELECT id, name, price FROM menu_items WHERE id IN (?) AND is_available = 1'

  db.query(menuQuery, [itemIds], (menuError, menuRows) => {
    if (menuError) {
      return next(menuError)
    }

    if (menuRows.length !== itemIds.length) {
      return res.status(400).json({ message: 'One or more items are no longer available' })
    }

    const menuMap = menuRows.reduce((acc, item) => {
      acc[item.id] = item
      return acc
    }, {})

    const preparedItems = items.map((item) => {
      const menuItem = menuMap[item.menuItemId]
      return {
        menuItemId: item.menuItemId,
        quantity: Number(item.quantity),
        priceAtOrder: Number(menuItem.price),
        lineTotal: Number(menuItem.price) * Number(item.quantity),
      }
    })

    const totalAmount = preparedItems.reduce((acc, item) => acc + item.lineTotal, 0)
    const insertOrderQuery = 'INSERT INTO orders (table_number, total_amount, status) VALUES (?, ?, ?)'

    db.query(insertOrderQuery, [tableNumber, totalAmount, 'pending'], (orderError, orderResult) => {
      if (orderError) {
        return next(orderError)
      }

      const orderId = orderResult.insertId
      const orderItemsValues = preparedItems.map((item) => [
        orderId,
        item.menuItemId,
        item.quantity,
        item.priceAtOrder,
      ])

      const insertOrderItemsQuery =
        'INSERT INTO order_items (order_id, menu_item_id, quantity, price_at_order) VALUES ?'

      db.query(insertOrderItemsQuery, [orderItemsValues], (itemsError) => {
        if (itemsError) {
          return next(itemsError)
        }

        return res.status(201).json({
          message: 'Order created successfully',
          data: {
            orderId,
            totalAmount: Number(totalAmount.toFixed(2)),
          },
        })
      })
    })
  })
}

const getOrderStatus = (req, res, next) => {
  const orderId = Number(req.params.id)
  if (!orderId) {
    return res.status(400).json({ message: 'Invalid order ID' })
  }

  const query = 'SELECT id, table_number AS tableNumber, status, total_amount AS totalAmount FROM orders WHERE id = ?'
  db.query(query, [orderId], (error, rows) => {
    if (error) {
      return next(error)
    }

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Order not found' })
    }

    return res.status(200).json({
      message: 'Order status fetched',
      data: rows[0],
    })
  })
}

module.exports = { createOrder, getOrderStatus }
