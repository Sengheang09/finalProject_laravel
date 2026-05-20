import logo from '../assets/images/logo_shop.png'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer-new">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img src={logo} alt="TechNova" width="46" height="46" />
              <h4 className="m-0 fw-bold">TechNova</h4>
            </div>

            <p className="mb-4">
              Modern computer store for laptops, desktops, accessories, and trusted technology service in Cambodia.
            </p>

            <div className="d-flex gap-3">
              <i className="bi bi-facebook fs-4"></i>
              <i className="bi bi-instagram fs-4"></i>
              <i className="bi bi-telegram fs-4"></i>
            </div>
          </div>

          <div className="col-lg-3">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/">Home</Link></li>
              <li className="mb-2"><Link to="/products">Products</Link></li>
              <li className="mb-2"><Link to="/about">About</Link></li>
              <li className="mb-2"><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-4">
            <h5 className="fw-bold mb-3">Contact</h5>
            <p className="mb-2"><i className="bi bi-geo-alt me-2"></i>Phnom Penh, Cambodia</p>
            <p className="mb-2"><i className="bi bi-telephone me-2"></i>+855 96 704 7051</p>
            <p className="mb-0"><i className="bi bi-envelope me-2"></i>support@technova.com</p>
          </div>
        </div>

        <div className="border-top border-secondary mt-5 pt-4 text-center">
          <p className="mb-0 small">© 2026 TechNova. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}