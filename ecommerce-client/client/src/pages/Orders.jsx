import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errorMessage } from '../api';

const STATUS = {
  pending: 'En attente',
  paid: 'Payée',
  shipped: 'Expédiée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/orders/mine')
      .then(({ data }) => setOrders(data))
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <h1>Mes commandes</h1>
      {loading && <p className="muted">Chargement...</p>}
      {error && <p className="alert">{error}</p>}
      {!loading && !error && orders.length === 0 && (
        <p>Vous n'avez pas encore de commande. <Link to="/">Voir la boutique</Link></p>
      )}
      {orders.map((o) => (
        <section key={o._id} className="order">
          <div className="card-row">
            <strong>Commande du {new Date(o.createdAt).toLocaleDateString('fr-FR')}</strong>
            <span className={`badge ${o.status}`}>{STATUS[o.status]}</span>
          </div>
          <ul>
            {o.items.map((i) => (
              <li key={i.product}>{i.quantity} x {i.name} ({i.price.toFixed(2)} €)</li>
            ))}
          </ul>
          <p className="muted">
            Livraison : {o.shippingAddress.address}, {o.shippingAddress.postalCode} {o.shippingAddress.city}, {o.shippingAddress.country}
          </p>
          <strong>Total : {o.total.toFixed(2)} €</strong>
        </section>
      ))}
    </div>
  );
}
