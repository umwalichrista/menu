import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchOrderStatus } from '../api'

const statusStyles = {
  pending: 'text-yellow-300',
  accepted: 'text-green-300',
  cancelled: 'text-red-300',
}

function SuccessPage() {
  const { orderId } = useParams()
  const [status, setStatus] = useState('pending')

  useEffect(() => {
    let intervalId

    const loadStatus = () => {
      fetchOrderStatus(orderId)
        .then((response) => {
          setStatus(response.data.status)
        })
        .catch(() => {})
    }

    loadStatus()
    intervalId = setInterval(loadStatus, 5000)

    return () => clearInterval(intervalId)
  }, [orderId])

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-10 md:px-8">
      <section className="glass-card w-full rounded-2xl p-8 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-300">Order Sent</p>
        <h1 className="mt-3 text-4xl font-bold">Thank You</h1>
        <p className="mt-3 text-zinc-300">
          Your order <span className="font-semibold text-white">#{orderId}</span> has been saved for the kitchen.
        </p>
        <p className={`mt-3 text-sm uppercase tracking-[0.2em] ${statusStyles[status] || 'text-zinc-300'}`}>
          Status: {status}
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-xl border border-white bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200"
        >
          Start New Order
        </Link>
      </section>
    </main>
  )
}

export default SuccessPage
