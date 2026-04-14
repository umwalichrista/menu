import { Link } from 'react-router-dom'
import formatRwf from '../utils/currency'

function CartDrawer({ cart, tableNumber, onUpdateCart }) {
  const total = cart.reduce((acc, item) => acc + item.quantity * Number(item.price), 0)

  const updateQuantity = (id, delta) => {
    const nextCart = cart
      .map((item) =>
        item.id === id ? { ...item, quantity: Math.max(item.quantity + delta, 0) } : item,
      )
      .filter((item) => item.quantity > 0)
    onUpdateCart(nextCart)
  }

  return (
    <aside className="glass-card rounded-2xl p-5">
      <h2 className="text-xl font-semibold">Cart</h2>
      <div className="mt-4 space-y-3">
        {cart.length === 0 && <p className="text-sm text-zinc-300">Your cart is empty.</p>}
        {cart.map((item) => (
          <div key={item.id} className="rounded-xl border border-white/20 p-3">
            <p className="font-medium">{item.name}</p>
            <div className="mt-2 flex items-center justify-between text-sm text-zinc-300">
              <span>{formatRwf(item.price)}</span>
              <div className="flex items-center gap-2">
                <button className="rounded border border-white px-2 py-1" onClick={() => updateQuantity(item.id, -1)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button className="rounded border border-white px-2 py-1" onClick={() => updateQuantity(item.id, 1)}>
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 border-t border-white/20 pt-4">
        <div className="mb-3 flex items-center justify-between text-sm">
          <span>Total</span>
          <span className="text-lg font-bold">{formatRwf(total)}</span>
        </div>
        {tableNumber ? (
          <Link
            to="/checkout"
            className="block rounded-xl border border-white bg-white px-4 py-2 text-center font-medium text-black transition hover:bg-zinc-200"
          >
            Checkout
          </Link>
        ) : (
          <p className="rounded-xl border border-white/40 px-4 py-2 text-center text-sm text-zinc-300">
            Set table number first
          </p>
        )}
      </div>
    </aside>
  )
}

export default CartDrawer
