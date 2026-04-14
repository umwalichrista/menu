import { QRCodeSVG } from 'qrcode.react'
import { useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { fetchRestaurantSettings } from '../api'
import QrScanner from '../components/QrScanner'

function LandingPage({ tableNumber, tableCount, onUpdateTableNumber, onUpdateTableCount }) {
  const navigate = useNavigate()

  const orderUrl = useMemo(() => {
    if (!tableNumber) {
      return `${window.location.origin}/order`
    }
    return `${window.location.origin}/order?table=${encodeURIComponent(tableNumber)}`
  }, [tableNumber])

  const handleScan = (decodedText) => {
    if (decodedText.includes('/order')) {
      const decodedTable = decodedText.match(/[?&]table=([^&]+)/)
      if (decodedTable && decodedTable[1]) {
        onUpdateTableNumber(decodeURIComponent(decodedTable[1]))
      }
      navigate('/order')
    }
  }

  useEffect(() => {
    fetchRestaurantSettings()
      .then((response) => onUpdateTableCount(response.data.tableCount))
      .catch(() => {})
  }, [onUpdateTableCount])

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 md:px-8">
      <section className="mb-8 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-300">Menu Hub</p>
        <h1 className="mt-3 text-4xl font-bold md:text-6xl">Scan, Sit, Order</h1>
        <p className="mx-auto mt-4 max-w-2xl text-zinc-300">
          A dine-in QR ordering experience. Scan the code to land directly on the menu and place your order.
        </p>
        <p className="mt-2 text-sm text-zinc-400">Available tables: 1 - {tableCount}</p>
        <div className="mx-auto mt-6 max-w-sm text-left">
          <label className="text-xs uppercase tracking-[0.25em] text-zinc-300">Table Number</label>
          <input
            value={tableNumber}
            onChange={(event) => onUpdateTableNumber(event.target.value)}
            placeholder="e.g. T12"
            className="mt-2 w-full rounded-xl border border-white/30 bg-black/40 px-4 py-3 text-white outline-none focus:border-white"
          />
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-2xl font-semibold">Restaurant QR Code</h2>
          <p className="mt-2 text-sm text-zinc-300">Customers can scan this to open ordering instantly.</p>
          <div className="mt-6 flex justify-center rounded-2xl bg-white p-6">
            <QRCodeSVG value={orderUrl} size={220} />
          </div>
          <p className="mt-4 break-all text-xs text-zinc-400">{orderUrl}</p>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-2xl font-semibold">Scan From Camera</h2>
          <p className="mt-2 text-sm text-zinc-300">Try scanning now and jump to the order menu.</p>
          <div className="mt-6">
            <QrScanner onScanSuccess={handleScan} />
          </div>
        </div>
      </section>

      <div className="mt-8 text-center">
        <Link
          to={tableNumber ? `/order?table=${encodeURIComponent(tableNumber)}` : '/order'}
          className="inline-block rounded-xl border border-white bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200"
        >
          Start Ordering
        </Link>
        <div className="mt-4">
          <Link to="/admin/login" className="text-sm text-zinc-300 underline underline-offset-4">
            Admin login
          </Link>
        </div>
      </div>
    </main>
  )
}

export default LandingPage
