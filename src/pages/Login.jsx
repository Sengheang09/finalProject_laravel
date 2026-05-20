import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const submit = async (e) => {
    e.preventDefault()

    try {
      const res = await login(form.email, form.password)

      if (res.user.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/')
      }
    } catch (error) {
      alert('Login failed')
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
                <i className="bi bi-shield-lock me-2"></i>
                Secure Login
              </div>

              <h1>Welcome Back!</h1>

              <p>
                Login to continue shopping your favorite laptops,
                desktops, and accessories.
              </p>

              <i className="bi bi-laptop auth-big-icon"></i>
            </div>

            <div className="auth-form-box">

              <h2>Login Account</h2>

              <p className="auth-desc">
                Enter your email and password
              </p>

              <form onSubmit={submit}>

                <div className="mb-4">
                  <label className="auth-label">
                    Email
                  </label>

                  <div className="auth-input">
                    <i className="bi bi-envelope"></i>

                    <input
                      type="email"
                      placeholder="Enter email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          email: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="auth-label">
                    Password
                  </label>

                  <div className="auth-input">
                    <i className="bi bi-lock"></i>

                    <input
                      type="password"
                      placeholder="Enter password"
                      value={form.password}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          password: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <button className="auth-btn-login">
                  Login
                </button>
              </form>

              <div className="auth-switch">
                Don&apos;t have an account?

                <Link to="/register">
                  Create Account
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