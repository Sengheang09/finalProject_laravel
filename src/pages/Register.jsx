import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const submit = async (e) => {
    e.preventDefault()

    try {
      await register(form)
      navigate('/')
    } catch (error) {
      alert('Signup failed')
    }
  }

  return (
    <>
      <Navbar />

      <main className="auth-page-new">
        <div className="container">
          <div className="auth-card-new">

            <div className="auth-banner">
              <div className="auth-badge">
                <i className="bi bi-person-plus me-2"></i>
                Create Account
              </div>

              <h1>Join TechNova</h1>

              <p>
                Create your customer account and start shopping modern computer products.
              </p>

              <i className="bi bi-pc-display auth-big-icon"></i>
            </div>

            <div className="auth-form-box">
              <h2>Create Account</h2>

              <p className="auth-desc">
                Register as a new customer
              </p>

              <form onSubmit={submit}>
                <div className="mb-4">
                  <label className="auth-label">Name</label>

                  <div className="auth-input">
                    <i className="bi bi-person"></i>

                    <input
                      type="text"
                      placeholder="Enter full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="auth-label">Email</label>

                  <div className="auth-input">
                    <i className="bi bi-envelope"></i>

                    <input
                      type="email"
                      placeholder="Enter email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="auth-label">Password</label>

                  <div className="auth-input">
                    <i className="bi bi-lock"></i>

                    <input
                      type="password"
                      placeholder="Create password"
                      value={form.password}
                      onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <button className="auth-btn-login">
                  Sign Up
                </button>
              </form>

              <div className="auth-switch">
                Already have an account?

                <Link to="/login">
                  Login
                </Link>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}