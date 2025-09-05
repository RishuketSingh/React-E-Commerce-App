import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Header from '../components/Header'

export default function Cart() {
  const { cart, removeFromCart, cartTotal } = useCart()
  const navigate = useNavigate()

  return (
    <div className="app">
      <Header />
      
      <main>
        <h1>🛒 Shopping Cart</h1>
        
        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty. Start shopping!</p>
            <button 
              className="shopping-btn"
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="cart-section">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-quantity">Quantity: {item.quantity}</span>
                </div>
                <div className="cart-item-price">
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                  >
                    {item.quantity > 1 ? 'Remove One' : 'Remove All'}
                  </button>
                </div>
              </div>
            ))}
            
            <div className="cart-total">
              <h2>Total: ${cartTotal.toFixed(2)}</h2>
            </div>
            
            <button 
              className="checkout-btn"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </main>
    </div>
  )
}