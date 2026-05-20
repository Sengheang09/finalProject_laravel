import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Loader from '../components/Loader'
import API from '../services/api'
import { useCart } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      const response = await API.get(`/products/${id}`)
      setProduct(response.data)
    } catch (error) {
      console.error('Product detail API error:', error)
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
            <h1 className="display-4">Product Details</h1>
            <p className="section-subtitle">Check product information before adding to cart.</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container">
            {loading ? (
              <Loader />
            ) : !product ? (
              <div className="text-center py-5">
                <h2 className="text-danger">Product Not Found</h2>
                <Link to="/products" className="btn btn-primary rounded-pill mt-3">
                  Back to Products
                </Link>
              </div>
            ) : (
              <div className="clean-card p-4 p-lg-5">
                <div className="row align-items-center g-5">
                  <div className="col-lg-6 text-center">
                    <div className="product-img-wrap rounded-5" style={{ height: '430px' }}>
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="img-fluid"
                        style={{ maxHeight: '360px', objectFit: 'contain' }}
                      />
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <span className="badge bg-primary rounded-pill px-3 py-2 text-capitalize mb-3">
                      {product.category}
                    </span>

                    <h1 className="fw-bold text-dark mb-3">{product.name}</h1>

                    <div className="d-flex align-items-center gap-3 mb-4">
                      <h2 className="product-price m-0">${product.price}</h2>
                      {product.original_price && (
                        <h5 className="text-muted text-decoration-line-through m-0">
                          ${product.original_price}
                        </h5>
                      )}
                    </div>

                    <p className="lead text-muted mb-4">{product.description}</p>

                    <h5 className="fw-bold mb-3">Specifications</h5>
                    <div className="row g-2 mb-4">
                      {product.specs?.split('•').map((spec, index) => (
                        <div className="col-md-6" key={index}>
                          <div className="d-flex align-items-center gap-2">
                            <i className="bi bi-check-circle-fill text-primary"></i>
                            <span>{spec.trim()}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="d-flex flex-wrap gap-3">
                      <button
                        className="btn btn-primary btn-lg rounded-pill px-5"
                        onClick={() => addToCart(product)}
                      >
                        <i className="bi bi-bag-plus me-2"></i>
                        Add to Cart
                      </button>

                      <Link
                        to="/products"
                        className="btn btn-light btn-lg rounded-pill px-5"
                      >
                        Continue Shopping
                      </Link>
                    </div>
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