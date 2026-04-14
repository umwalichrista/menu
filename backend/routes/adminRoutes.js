const express = require('express')
const {
  getDashboardData,
  updateOrderStatus,
  updateTableCount,
  createCategory,
  createMenuItem,
  toggleMenuItemAvailability,
} = require('../controllers/adminController')
const { requireAdmin } = require('../middlewares/requireAdmin')

const router = express.Router()

router.use(requireAdmin)
router.get('/dashboard', getDashboardData)
router.patch('/orders/:id/status', updateOrderStatus)
router.patch('/settings/table-count', updateTableCount)
router.post('/categories', createCategory)
router.post('/menu-items', createMenuItem)
router.patch('/menu-items/:id/availability', toggleMenuItemAvailability)

module.exports = router
