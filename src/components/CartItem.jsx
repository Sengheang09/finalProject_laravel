import { useCart } from '../context/CartContext'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <tr>
      <td>
        <div className="d-flex align-items-center gap-3">
          <div className="bg-light rounded-4 p-2">
            <img
              src={item.image_url}
              alt={item.name}
              style={{ width: '70px', height: '70px', objectFit: 'contain' }}
            />
          </div>
          <strong>{item.name}</strong>
        </div>
      </td>

      <td className="fw-bold">${item.price}</td>

      <td>
        <div className="d-flex align-items-center gap-2">
          <button
            className="btn btn-light rounded-circle"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
          >
            -
          </button>

          <strong>{item.quantity}</strong>

          <button
            className="btn btn-light rounded-circle"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            +
          </button>
        </div>
      </td>

      <td className="fw-bold text-primary">${item.price * item.quantity}</td>

      <td>
        <button
          className="btn btn-light text-danger rounded-circle"
          onClick={() => removeFromCart(item.id)}
        >
          <i className="bi bi-trash"></i>
        </button>
      </td>
    </tr>
  )
}