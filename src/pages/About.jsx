import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function About() {
  return (
    <>
      <Navbar />

      <main>
        <section className="page-hero">
          <div className="container">
            <span className="hero-badge">
              <i className="bi bi-info-circle"></i>
              About Us
            </span>
            <h1 className="display-4">About TechNova</h1>
            <p className="section-subtitle">
              A modern computer shop built for students, workers, gamers, and businesses.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container">
            <div className="row align-items-center g-5 mb-5">
              <div className="col-lg-6">
                <h2 className="section-title mb-4">Trusted Technology Store Since 2015</h2>
                <p className="lead text-muted">
                  TechNova provides high-quality laptops, desktops, computer accessories,
                  and support services for customers in Cambodia.
                </p>
                <p className="text-muted">
                  Our goal is to make technology easier to buy, easier to understand,
                  and easier to use.
                </p>
              </div>

              <div className="col-lg-6">
                <div className="clean-card p-5 text-center">
                  <i className="bi bi-pc-display-horizontal hero-laptop"></i>
                </div>
              </div>
            </div>

            <div className="row g-4 mb-5">
              <div className="col-md-6">
                <div className="clean-card p-4 h-100">
                  <div className="icon-box mb-4">
                    <i className="bi bi-bullseye"></i>
                  </div>
                  <h3 className="fw-bold">Our Mission</h3>
                  <p className="text-muted mb-0">
                    To provide reliable technology products at competitive prices with friendly customer support.
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div className="clean-card p-4 h-100">
                  <div className="icon-box mb-4">
                    <i className="bi bi-eye"></i>
                  </div>
                  <h3 className="fw-bold">Our Vision</h3>
                  <p className="text-muted mb-0">
                    To become one of Cambodia’s most trusted computer and accessories stores.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mb-5">
              <h2 className="section-title">Why Choose Us?</h2>
            </div>

            <div className="row g-4">
              <div className="col-md-3">
                <div className="clean-card p-4 text-center h-100">
                  <div className="icon-box mx-auto mb-3">
                    <i className="bi bi-shield-check"></i>
                  </div>
                  <h5 className="fw-bold">Warranty</h5>
                  <p className="small text-muted mb-0">Official product warranty.</p>
                </div>
              </div>

              <div className="col-md-3">
                <div className="clean-card p-4 text-center h-100">
                  <div className="icon-box mx-auto mb-3">
                    <i className="bi bi-tags"></i>
                  </div>
                  <h5 className="fw-bold">Best Price</h5>
                  <p className="small text-muted mb-0">Good products with fair prices.</p>
                </div>
              </div>

              <div className="col-md-3">
                <div className="clean-card p-4 text-center h-100">
                  <div className="icon-box mx-auto mb-3">
                    <i className="bi bi-truck"></i>
                  </div>
                  <h5 className="fw-bold">Delivery</h5>
                  <p className="small text-muted mb-0">Fast delivery service.</p>
                </div>
              </div>

              <div className="col-md-3">
                <div className="clean-card p-4 text-center h-100">
                  <div className="icon-box mx-auto mb-3">
                    <i className="bi bi-headset"></i>
                  </div>
                  <h5 className="fw-bold">Support</h5>
                  <p className="small text-muted mb-0">Friendly customer support.</p>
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