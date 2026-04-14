const handleResponse = async (response) => {
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(payload.message || 'Request failed')
  }
  return payload
}

export const fetchMenuItems = async () => {
  const response = await fetch('/api/menu-items')
  return handleResponse(response)
}

export const fetchRestaurantSettings = async () => {
  const response = await fetch('/api/menu-items/settings')
  return handleResponse(response)
}

export const createOrder = async (orderPayload) => {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderPayload),
  })
  return handleResponse(response)
}

export const fetchOrderStatus = async (orderId) => {
  const response = await fetch(`/api/orders/${orderId}`)
  return handleResponse(response)
}

export const adminLogin = async (credentials) => {
  const response = await fetch('/api/auth/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })
  return handleResponse(response)
}

export const fetchAdminDashboard = async (token) => {
  const response = await fetch('/api/admin/dashboard', {
    headers: { Authorization: `Bearer ${token}` },
  })
  return handleResponse(response)
}

export const updateAdminOrderStatus = async (token, orderId, status) => {
  const response = await fetch(`/api/admin/orders/${orderId}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  })
  return handleResponse(response)
}

export const updateTableCount = async (token, tableCount) => {
  const response = await fetch('/api/admin/settings/table-count', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ tableCount }),
  })
  return handleResponse(response)
}

export const createCategory = async (token, name) => {
  const response = await fetch('/api/admin/categories', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name }),
  })
  return handleResponse(response)
}

export const createMenuItem = async (token, payload) => {
  const response = await fetch('/api/admin/menu-items', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  })
  return handleResponse(response)
}

export const toggleMenuItemAvailability = async (token, itemId, isAvailable) => {
  const response = await fetch(`/api/admin/menu-items/${itemId}/availability`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ isAvailable }),
  })
  return handleResponse(response)
}
