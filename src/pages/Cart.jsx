import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CartItem from '../components/CartItem'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Cart() {
  const { cart, cartTotal } = useCart()
  const { user } = useAuth()

  return (
    <>
      <Navbar />

      <main>
        <section className="page-hero">
          <div className="container">
            <h1 className="display-4">Shopping Cart</h1>
            <p className="section-subtitle">Review your selected products before checkout.</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container">
            {cart.length === 0 ? (
              <div className="clean-card text-center p-5">
                <i className="bi bi-bag-x display-1 text-muted"></i>
                <h2 className="fw-bold mt-3">Your cart is empty</h2>
                <p className="text-muted">Add some products to start shopping.</p>
                <Link to="/products" className="btn btn-primary rounded-pill px-5">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="row g-4">
                <div className="col-lg-8">
                  <div className="clean-card p-4">
                    <div className="table-responsive">
                      <table className="table align-middle mb-0">
                        <thead>
                          <tr>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Qty</th>
                            <th>Total</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {cart.map((item) => (
                            <CartItem key={item.id} item={item} />
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="clean-card p-4 sticky-top" style={{ top: '110px' }}>
                    <h4 className="fw-bold mb-4">Order Summary</h4>

                    <div className="d-flex justify-content-between mb-3">
                      <span className="text-muted">Subtotal</span>
                      <strong>${cartTotal}</strong>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                      <span className="text-muted">Shipping</span>
                      <strong className="text-success">Free</strong>
                    </div>

                    <hr />

                    <div className="d-flex justify-content-between mb-4">
                      <h5 className="fw-bold">Total</h5>
                      <h5 className="fw-bold text-primary">${cartTotal}</h5>
                    </div>

                    {user ? (
                      <Link to="/checkout" className="btn btn-primary w-100 rounded-pill py-3">
                        Proceed to Checkout
                      </Link>
                    ) : (
                      <>
                        <Link to="/login" className="btn btn-primary w-100 rounded-pill py-3">
                          Login to Checkout
                        </Link>
                        <p className="small text-muted text-center mt-3 mb-0">
                          You must login before buying products.
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}