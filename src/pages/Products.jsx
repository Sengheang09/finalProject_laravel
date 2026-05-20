import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Loader from '../components/Loader'
import ProductCard from '../components/ProductCard'
import API from '../services/api'

export default function Products() {
  const [products, setProducts] = useState([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('popular')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await API.get('/products')
      setProducts(response.data)
    } catch (error) {
      console.error('Product API error:', error)
    } finally {
      setLoading(false)
    }
  }

  let filteredProducts = products.filter((product) => {
    const matchCategory = filter === 'all' || product.category === filter
    const matchSearch = product.name.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  if (sort === 'low') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price)
  }

  if (sort === 'high') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price)
  }

  const featuredProducts = products.filter((p) => p.featured).slice(0, 3)

  return (
    <>
      <Navbar />

      <main>
        <section className="products-hero-new">
          <div className="container">
            <div className="text-center">
              <span className="hero-badge">
                <i className="bi bi-grid"></i>
                Premium Collection
              </span>

              <h1>Find Your Best Computer</h1>

              <p>
                Browse laptops, desktops, and accessories from our Laravel API.
              </p>

              <div className="products-search-box">
                <div className="search-control">
                  <i className="bi bi-search"></i>
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="popular">Popular</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                </select>
              </div>

              <div className="category-pills">
                {['all', 'laptops', 'desktops', 'accessories'].map((cat) => (
                  <button
                    key={cat}
                    className={filter === cat ? 'active' : ''}
                    onClick={() => setFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {featuredProducts.length > 0 && (
          <section className="featured-section">
            <div className="container">
              <div className="section-head">
                <div>
                  <h2>Featured Products</h2>
                  <p>Popular items recommended for you.</p>
                </div>
              </div>

              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* <section className="brand-section">
          <div className="container">
            <div className="brand-box">
              {['Apple', 'ASUS', 'MSI', 'Lenovo', 'Dell'].map((brand) => (
                <span key={brand}>{brand}</span>
              ))}
            </div>
          </div>
        </section> */}

        <section className="products-list-section">
          <div className="container">
            <div className="section-head">
              <div>
                <h2>All Products</h2>
                <p>{filteredProducts.length} products found</p>
              </div>
            </div>

            {loading ? (
              <Loader />
            ) : filteredProducts.length === 0 ? (
              <div className="empty-box">
                <i className="bi bi-search"></i>
                <h3>No products found</h3>
              </div>
            ) : (
              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}