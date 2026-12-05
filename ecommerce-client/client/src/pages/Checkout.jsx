import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import api, { errorMessage } from '../api';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ address: '', city: '', postalCode: '', country: '' });
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      await api.post('/orders', {
        items: items.map((i) => ({ product: i._id, quantity: i.quantity })),
        shippingAddress: form,
      });
      clear();
      navigate('/orders');
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container narrow">
      <h1>Valider la commande</h1>
      <p>{items.length} article(s) pour un total de <strong>{total.toFixed(2)} €</strong></p>
      <form onSubmit={submit} className="form">
        <label>
          Adresse
          <input name="address" value={form.address} onChange={change} required />
        </label>
        <label>
          Ville
          <input name="city" value={form.city} onChange={change} required />
        </label>
        <label>
          Code postal
          <input name="postalCode" value={form.postalCode} onChange={change} required />
        </label>
        <label>
          Pays
          <input name="country" value={form.country} onChange={change} required />
        </label>
        {error && <p className="alert">{error}</p>}
        <button className="btn" type="submit" disabled={sending}>
          {sending ? 'Envoi en cours...' : 'Confirmer la commande'}
        </button>
      </form>
    </div>
  );
}
