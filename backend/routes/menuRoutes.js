const express = require('express')
const { getMenuItems, getRestaurantSettings } = require('../controllers/menuController')

const router = express.Router()

router.get('/', getMenuItems)
router.get('/settings', getRestaurantSettings)

module.exports = router
