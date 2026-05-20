import { useState } from 'react'
import API from '../services/api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await API.post('/contact', form)
      alert('Message sent successfully!')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      console.error('Contact error:', error)
      alert('Message failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <main>
        <section className="page-hero">
          <div className="container">
            <span className="hero-badge">
              <i className="bi bi-chat-dots"></i>
              Contact Us
            </span>
            <h1 className="display-4">Get In Touch</h1>
            <p className="section-subtitle">
              Have questions? Send us a message and we will reply soon.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-5">
                <div className="clean-card p-4 h-100">
                  <h3 className="fw-bold mb-4">Contact Information</h3>

                  <div className="d-flex gap-3 mb-4">
                    <div className="icon-box">
                      <i className="bi bi-geo-alt"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold">Address</h5>
                      <p className="text-muted mb-0">Tuek Thla, Khan Sen Sok, Phnom Penh, Cambodia</p>
                    </div>
                  </div>

                  <div className="d-flex gap-3 mb-4">
                    <div className="icon-box">
                      <i className="bi bi-telephone"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold">Phone</h5>
                      <p className="text-muted mb-0">+855 23 456 789</p>
                      <p className="text-muted mb-0">+855 81 234 567</p>
                    </div>
                  </div>

                  <div className="d-flex gap-3">
                    <div className="icon-box">
                      <i className="bi bi-envelope"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold">Email</h5>
                      <p className="text-muted mb-0">support@technova.com</p>
                      <p className="text-muted mb-0">technova.shop@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <div className="clean-card p-4 p-lg-5">
                  <h3 className="fw-bold mb-4">Send Message</h3>

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Full Name</label>
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Email</label>
                        <input
                          type="email"
                          className="form-control form-control-lg"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-12">
                        <label className="form-label fw-semibold">Subject</label>
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-12">
                        <label className="form-label fw-semibold">Message</label>
                        <textarea
                          className="form-control form-control-lg"
                          name="message"
                          rows="5"
                          value={form.message}
                          onChange={handleChange}
                          required
                        ></textarea>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg rounded-pill px-5 mt-4"
                      disabled={loading}
                    >
                      {loading ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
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