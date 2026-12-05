import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { items, setQuantity, removeItem, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container">
        <h1>Votre panier est vide</h1>
        <Link to="/" className="btn">Parcourir la boutique</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Votre panier</h1>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Produit</th>
              <th>Prix</th>
              <th>Quantité</th>
              <th>Sous-total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i._id}>
                <td>{i.name}</td>
                <td>{i.price.toFixed(2)} €</td>
                <td>
                  <input
                    type="number"
                    min="1"
                    max={i.stock}
                    value={i.quantity}
                    onChange={(e) => setQuantity(i._id, Number(e.target.value) || 1)}
                    style={{ width: 70 }}
                  />
                </td>
                <td>{(i.price * i.quantity).toFixed(2)} €</td>
                <td>
                  <button className="link-btn danger" onClick={() => removeItem(i._id)}>
                    Retirer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="total">Total : {total.toFixed(2)} €</p>
      <button className="btn" onClick={() => navigate(user ? '/checkout' : '/login')}>
        {user ? 'Passer la commande' : 'Se connecter pour commander'}
      </button>
    </div>
  );
}
