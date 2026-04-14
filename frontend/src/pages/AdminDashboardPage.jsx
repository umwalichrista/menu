import { useEffect, useState } from 'react'
import {
  createCategory,
  createMenuItem,
  fetchAdminDashboard,
  toggleMenuItemAvailability,
  updateAdminOrderStatus,
  updateTableCount,
} from '../api'
import formatRwf from '../utils/currency'

function AdminDashboardPage({ token, onLogout }) {
  const [dashboard, setDashboard] = useState(null)
  const [error, setError] = useState('')
  const [categoryName, setCategoryName] = useState('')
  const [itemForm, setItemForm] = useState({ name: '', description: '', price: '', categoryId: '' })
  const [tableCount, setTableCount] = useState(20)

  const loadDashboard = () => {
    fetchAdminDashboard(token)
      .then((response) => {
        setDashboard(response.data)
        setTableCount(response.data.settings.tableCount)
      })
      .catch((loadError) => setError(loadError.message))
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  if (!dashboard) {
    return <main className="p-8">{error || 'Loading admin dashboard...'}</main>
  }

  const updateStatus = async (orderId, status) => {
    await updateAdminOrderStatus(token, orderId, status)
    loadDashboard()
  }

  const submitCategory = async (event) => {
    event.preventDefault()
    await createCategory(token, categoryName)
    setCategoryName('')
    loadDashboard()
  }

  const submitItem = async (event) => {
    event.preventDefault()
    await createMenuItem(token, {
      ...itemForm,
      price: Number(itemForm.price),
      categoryId: Number(itemForm.categoryId),
    })
    setItemForm({ name: '', description: '', price: '', categoryId: '' })
    loadDashboard()
  }

  const saveTableCount = async () => {
    await updateTableCount(token, Number(tableCount))
    loadDashboard()
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-300">Admin Panel</p>
          <h1 className="text-4xl font-bold">Restaurant Controls</h1>
        </div>
        <button onClick={onLogout} className="rounded-xl border border-white/50 px-4 py-2">
          Logout
        </button>
      </header>

      <section className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="glass-card rounded-xl p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-300">Table Count</p>
          <div className="mt-2 flex gap-2">
            <input
              type="number"
              min="1"
              value={tableCount}
              onChange={(event) => setTableCount(event.target.value)}
              className="w-full rounded-lg border border-white/30 bg-black/30 px-3 py-2"
            />
            <button onClick={saveTableCount} className="rounded-lg bg-white px-3 py-2 text-black">
              Save
            </button>
          </div>
        </div>
      </section>

      <section className="mb-6 grid gap-6 lg:grid-cols-2">
        <div className="glass-card rounded-xl p-4">
          <h2 className="text-2xl font-semibold">Orders</h2>
          <div className="mt-4 space-y-3">
            {dashboard.orders.map((order) => (
              <div key={order.id} className="rounded-lg border border-white/20 p-3">
                <p>Order #{order.id} - Table {order.tableNumber}</p>
                <p className="text-sm text-zinc-300">Total: {formatRwf(order.totalAmount)} | Status: {order.status}</p>
                <div className="mt-2 flex gap-2">
                  <button onClick={() => updateStatus(order.id, 'accepted')} className="rounded border border-green-400 px-3 py-1 text-green-300">
                    Accept
                  </button>
                  <button onClick={() => updateStatus(order.id, 'cancelled')} className="rounded border border-red-400 px-3 py-1 text-red-300">
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <form onSubmit={submitCategory} className="glass-card rounded-xl p-4">
            <h2 className="text-xl font-semibold">Add Category</h2>
            <input
              value={categoryName}
              onChange={(event) => setCategoryName(event.target.value)}
              className="mt-3 w-full rounded-lg border border-white/30 bg-black/30 px-3 py-2"
              placeholder="Category name"
            />
            <button className="mt-3 rounded-lg bg-white px-4 py-2 text-black">Create</button>
          </form>

          <form onSubmit={submitItem} className="glass-card rounded-xl p-4">
            <h2 className="text-xl font-semibold">Add Menu Item</h2>
            <input value={itemForm.name} onChange={(event) => setItemForm({ ...itemForm, name: event.target.value })} className="mt-3 w-full rounded-lg border border-white/30 bg-black/30 px-3 py-2" placeholder="Name" />
            <input value={itemForm.description} onChange={(event) => setItemForm({ ...itemForm, description: event.target.value })} className="mt-3 w-full rounded-lg border border-white/30 bg-black/30 px-3 py-2" placeholder="Description" />
            <input type="number" value={itemForm.price} onChange={(event) => setItemForm({ ...itemForm, price: event.target.value })} className="mt-3 w-full rounded-lg border border-white/30 bg-black/30 px-3 py-2" placeholder="Price in RWF" />
            <select value={itemForm.categoryId} onChange={(event) => setItemForm({ ...itemForm, categoryId: event.target.value })} className="mt-3 w-full rounded-lg border border-white/30 bg-black/30 px-3 py-2">
              <option value="">Select category</option>
              {dashboard.categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
            <button className="mt-3 rounded-lg bg-white px-4 py-2 text-black">Add Item</button>
          </form>
        </div>
      </section>

      <section className="glass-card rounded-xl p-4">
        <h2 className="text-2xl font-semibold">Menu Inventory</h2>
        <div className="mt-4 space-y-2">
          {dashboard.menuItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-lg border border-white/20 p-3">
              <p>{item.name} ({item.category}) - {formatRwf(item.price)}</p>
              <button
                onClick={async () => {
                  await toggleMenuItemAvailability(token, item.id, !item.isAvailable)
                  loadDashboard()
                }}
                className="rounded border border-white/40 px-3 py-1"
              >
                {item.isAvailable ? 'Disable' : 'Enable'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default AdminDashboardPage
