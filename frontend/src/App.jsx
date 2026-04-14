import { useMemo, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AnimatedBackground from './components/AnimatedBackground'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminLoginPage from './pages/AdminLoginPage'
import CheckoutPage from './pages/CheckoutPage'
import LandingPage from './pages/LandingPage'
import MenuPage from './pages/MenuPage'
import SuccessPage from './pages/SuccessPage'

const CART_KEY = 'menu_hub_cart'
const TABLE_KEY = 'menu_hub_table'
const ADMIN_TOKEN_KEY = 'menu_hub_admin_token'

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem(CART_KEY)
    return savedCart ? JSON.parse(savedCart) : []
  })
  const [tableNumber, setTableNumber] = useState(() => {
    return localStorage.getItem(TABLE_KEY) || ''
  })
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem(ADMIN_TOKEN_KEY) || '')
  const [tableCount, setTableCount] = useState(20)

  const saveCart = (nextCart) => {
    setCart(nextCart)
    localStorage.setItem(CART_KEY, JSON.stringify(nextCart))
  }

  const saveTableNumber = (nextTableNumber) => {
    const normalized = nextTableNumber.trim()
    setTableNumber(normalized)
    localStorage.setItem(TABLE_KEY, normalized)
  }

  const saveAdminToken = (token) => {
    setAdminToken(token)
    localStorage.setItem(ADMIN_TOKEN_KEY, token)
  }

  const logoutAdmin = () => {
    setAdminToken('')
    localStorage.removeItem(ADMIN_TOKEN_KEY)
  }

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart],
  )

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black text-white">
      <AnimatedBackground />
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              tableNumber={tableNumber}
              tableCount={tableCount}
              onUpdateTableNumber={saveTableNumber}
              onUpdateTableCount={setTableCount}
            />
          }
        />
        <Route
          path="/order"
          element={
            <MenuPage
              cart={cart}
              cartCount={cartCount}
              tableNumber={tableNumber}
              tableCount={tableCount}
              onUpdateTableNumber={saveTableNumber}
              onUpdateCart={saveCart}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cart={cart}
              tableNumber={tableNumber}
              tableCount={tableCount}
              onUpdateTableNumber={saveTableNumber}
              onUpdateCart={saveCart}
            />
          }
        />
        <Route path="/success/:orderId" element={<SuccessPage />} />
        <Route
          path="/admin/login"
          element={adminToken ? <Navigate to="/admin" replace /> : <AdminLoginPage onLogin={saveAdminToken} />}
        />
        <Route
          path="/admin"
          element={
            adminToken ? (
              <AdminDashboardPage token={adminToken} onLogout={logoutAdmin} />
            ) : (
              <Navigate to="/admin/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
