import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { fetchMenuItems } from '../api'
import CartDrawer from '../components/CartDrawer'
import MenuItemCard from '../components/MenuItemCard'

function MenuPage({ cart, cartCount, tableNumber, onUpdateTableNumber, onUpdateCart }) {
  const [menu, setMenu] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const tableFromUrl = searchParams.get('table')
    if (tableFromUrl) {
      onUpdateTableNumber(tableFromUrl)
    }
  }, [onUpdateTableNumber, searchParams])

  useEffect(() => {
    fetchMenuItems()
      .then((data) => setMenu(data.data || []))
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setLoading(false))
  }, [])

  const visibleItems = useMemo(
    () => menu.filter((item) => item.category === selectedCategory),
    [menu, selectedCategory],
  )

  const categories = useMemo(() => [...new Set(menu.map((item) => item.category))], [menu])

  useEffect(() => {
    if (!selectedCategory && categories.length > 0) {
      setSelectedCategory(categories[0])
    }
  }, [categories, selectedCategory])

  const addToCart = (item) => {
    const exists = cart.find((cartItem) => cartItem.id === item.id)
    if (exists) {
      onUpdateCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        ),
      )
      return
    }

    onUpdateCart([...cart, { ...item, quantity: 1 }])
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8">
      <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-zinc-300">Dine-In QR Ordering</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Menu Hub</h1>
          <p className="mt-2 text-zinc-300">Browse, add to cart, and send your order directly to the kitchen.</p>
          <Link to="/" className="mt-3 inline-block text-sm text-zinc-200 underline underline-offset-4">
            Back to landing
          </Link>
        </div>
        <div className="glass-card rounded-xl px-4 py-3 text-sm">
          Cart Items: <span className="font-bold">{cartCount}</span>
          <div className="mt-1 text-zinc-300">
            Table: <span className="font-semibold text-white">{tableNumber || 'Not set'}</span>
          </div>
        </div>
      </header>

      <div className="mb-6 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              selectedCategory === category
                ? 'border-white bg-white text-black'
                : 'border-white/40 text-white hover:border-white'
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {loading && <p>Loading menu...</p>}
      {error && <p className="text-red-300">{error}</p>}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="grid gap-4 sm:grid-cols-2">
          {!loading &&
            !error &&
            visibleItems.map((item) => (
              <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
            ))}
        </section>
        <CartDrawer cart={cart} tableNumber={tableNumber} onUpdateCart={onUpdateCart} />
      </div>
    </main>
  )
}

export default MenuPage
