import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createOrder } from '../api'
import formatRwf from '../utils/currency'

function CheckoutPage({ cart, tableNumber, tableCount, onUpdateTableNumber, onUpdateCart }) {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const total = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity * Number(item.price), 0),
    [cart],
  )

  const submitOrder = async () => {
    if (!tableNumber.trim()) {
      setError('Please enter your table number.')
      return
    }
    const extractedNumber = Number(String(tableNumber).replace(/\D/g, ''))
    if (!extractedNumber || extractedNumber > Number(tableCount || 0)) {
      setError(`Table number must be between 1 and ${tableCount}.`)
      return
    }
    if (cart.length === 0) {
      setError('Your cart is empty.')
      return
    }

    setSubmitting(true)
    setError('')
    try {
      const payload = {
        tableNumber: tableNumber.trim(),
        items: cart.map((item) => ({ menuItemId: item.id, quantity: item.quantity })),
      }
      const response = await createOrder(payload)
      onUpdateCart([])
      navigate(`/success/${response.data.orderId}`)
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10 md:px-8">
      <div className="glass-card rounded-2xl p-6 md:p-8">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <p className="mt-2 text-zinc-300">Final validation is done on the server using MySQL prices.</p>

        <label className="mt-6 block text-sm uppercase tracking-[0.2em] text-zinc-300">Table Number</label>
        <input
          value={tableNumber}
          onChange={(event) => onUpdateTableNumber(event.target.value)}
          className="mt-2 w-full rounded-xl border border-white/30 bg-black/40 px-4 py-3 text-white outline-none focus:border-white"
          placeholder="e.g. T12"
        />
        <p className="mt-2 text-xs text-zinc-400">Allowed range: 1 - {tableCount}</p>

        <div className="mt-6 space-y-2">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-lg border border-white/20 px-4 py-3 text-sm">
              <span>{item.name} x {item.quantity}</span>
              <span>{formatRwf(item.quantity * Number(item.price))}</span>
            </div>
          ))}
          {cart.length === 0 && <p className="text-sm text-zinc-300">No items selected.</p>}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-4">
          <span>Total</span>
          <strong className="text-xl">{formatRwf(total)}</strong>
        </div>

        {error && <p className="mt-4 text-sm text-red-300">{error}</p>}

        <div className="mt-6 flex gap-3">
          <button
            disabled={submitting}
            onClick={submitOrder}
            className="rounded-xl border border-white bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200 disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Place Order'}
          </button>
          <Link to="/order" className="rounded-xl border border-white/50 px-6 py-3 font-semibold">
            Back
          </Link>
        </div>
      </div>
    </main>
  )
}

export default CheckoutPage
