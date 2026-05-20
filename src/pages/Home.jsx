import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero-new">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <div className="hero-badge">
                  <i className="bi bi-stars"></i>
                  New modern computer store
                </div>

                <h1 className="hero-title mb-4">
                  Upgrade Your Setup With <span>Premium Tech</span>
                </h1>

                <p className="hero-text mb-4">
                  Shop powerful laptops, gaming desktops, accessories, and computer equipment with fast delivery and trusted support.
                </p>

                <div className="d-flex flex-wrap gap-3">
                  <Link to="/products" className="btn btn-primary btn-lg rounded-pill px-5">
                    Shop Products
                  </Link>

                  <Link to="/about" className="btn btn-light btn-lg rounded-pill px-5">
                    Learn More
                  </Link>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="hero-visual text-center">
                  <div className="float-card one">
                    <i className="bi bi-truck"></i>
                    <div>
                      <strong>Fast Delivery</strong>
                      <p className="m-0 small text-muted">Across Cambodia</p>
                    </div>
                  </div>

                  <i className="bi bi-laptop hero-laptop"></i>

                  <div className="float-card two">
                    <i className="bi bi-shield-check"></i>
                    <div>
                      <strong>Warranty</strong>
                      <p className="m-0 small text-muted">Official products</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="section-title">Why Shop With Us?</h2>
              <p className="section-subtitle">
                We make computer shopping easier, safer, and faster.
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="clean-card p-4 h-100">
                  <div className="icon-box mb-4">
                    <i className="bi bi-cpu"></i>
                  </div>
                  <h4 className="fw-bold">Quality Products</h4>
                  <p className="text-muted mb-0">
                    Original laptops, desktops, and accessories selected for students, workers, and gamers.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="clean-card p-4 h-100">
                  <div className="icon-box mb-4">
                    <i className="bi bi-lightning-charge"></i>
                  </div>
                  <h4 className="fw-bold">Fast Service</h4>
                  <p className="text-muted mb-0">
                    Quick ordering, simple checkout, and fast product delivery.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="clean-card p-4 h-100">
                  <div className="icon-box mb-4">
                    <i className="bi bi-headset"></i>
                  </div>
                  <h4 className="fw-bold">Friendly Support</h4>
                  <p className="text-muted mb-0">
                    Get help choosing products and solving technical problems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}