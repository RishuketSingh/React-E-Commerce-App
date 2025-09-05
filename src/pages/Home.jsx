import { useCart } from '../context/CartContext'
import Header from '../components/Header'
import '../App.css'

function Home() {
  const products = [
    { id: 1, name: "Wireless Headphones", price: 99.99, image: "/src/assets/products/headphones.jpg" },
    { id: 2, name: "Smart Watch", price: 199.99, image: "/src/assets/products/smartwatch.jpg" },
    { id: 3, name: "Bluetooth Speaker", price: 49.99, image: "/src/assets/products/speaker.jpg" },
    { id: 4, name: "Smartphone", price: 299.99, image: "/src/assets/products/smartphone.jpg" }
  ]

  const { cart, addToCart, removeFromCart, cartTotal } = useCart()

  return (
    <div className="app">
      <Header />
      
      {/* Product Grid */}
      <main className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </main>

      {/* Cart Display */}
      {cart.length > 0 && (
        <div className="cart-section">
          <h2>Shopping Cart</h2>
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <span>{item.name} (Qty: {item.quantity})</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
              <button onClick={() => removeFromCart(item.id)}>
                {item.quantity > 1 ? 'Remove One' : 'Remove All'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home