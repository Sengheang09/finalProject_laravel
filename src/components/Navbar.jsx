import logo from '../assets/images/logo_shop.png'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { cartCount } = useCart()
  const { user, logout } = useAuth()

  return (
    <nav className="navbar navbar-expand-lg fixed-top modern-navbar">
      <div className="container">

        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src={logo}
            alt="TechNova"
            className="brand-logo-wide"
          />
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav mx-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/products">
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">
                Contact
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">

            <NavLink
              className="btn btn-light rounded-pill px-3 position-relative"
              to="/cart"
            >
              <i className="bi bi-bag me-1"></i>
              Cart

              {cartCount > 0 && (
                <span className="cart-badge position-absolute top-0 start-100 translate-middle">
                  {cartCount}
                </span>
              )}
            </NavLink>

            {!user ? (
              <Link
                className="btn btn-primary rounded-pill px-4"
                to="/login"
              >
                Login
              </Link>
            ) : (
              <>
                {user.role === 'admin' && (
                  <>
                    <li className="nav-item ms-lg-2">
                      <Link
                        className="btn btn-dark rounded-pill px-4"
                        to="/admin"
                      >
                        Dashboard
                      </Link>
                    </li>

                    <li className="nav-item ms-lg-2">
                      <Link
                        className="btn btn-outline-dark rounded-pill px-4"
                        to="/admin/products"
                      >
                        Add Product
                      </Link>
                    </li>
                  </>
                )}

                <button
                  className="btn btn-outline-danger rounded-pill px-4"
                  onClick={logout}
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}