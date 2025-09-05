import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <h1>🛒 My E-Commerce Store</h1>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/checkout">Checkout</Link>
      </nav>
    </header>
  )
}