import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="col">
      <div className="product-card-pro">
        <div className="product-image-area">
          {product.featured && <span className="product-badge">Hot</span>}

          <button className="quick-view-btn">
            <i className="bi bi-heart"></i>
          </button>

          <img src={product.image_url} alt={product.name} />
        </div>

        <div className="product-info">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="product-category">{product.category}</span>
            <span className="product-rating">
              <i className="bi bi-star-fill"></i> 4.8
            </span>
          </div>

          <h5>{product.name}</h5>

          <p>{product.specs}</p>

          <div className="product-price-row">
            <div>
              <span className="product-price">${product.price}</span>
              {product.original_price && (
                <span className="old-price">${product.original_price}</span>
              )}
            </div>

            <span className="stock-badge">In Stock</span>
          </div>

          <div className="product-actions">
            <button onClick={() => addToCart(product)}>
              <i className="bi bi-bag-plus"></i>
              Add
            </button>

            <Link to={`/products/${product.id}`}>
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}