import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api';

const EMPTY = { name: '', description: '', price: '', category: '', image: '', stock: '' };
const STATUSES = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];
const LABELS = {
  pending: 'En attente',
  paid: 'Payée',
  shipped: 'Expédiée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const [p, o] = await Promise.all([
        api.get('/products', { params: { limit: 100 } }),
        api.get('/orders'),
      ]);
      setProducts(p.data.products);
      setOrders(o.data);
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const body = { ...form, price: Number(form.price), stock: Number(form.stock) };
    try {
      if (editingId) await api.put(`/products/${editingId}`, body);
      else await api.post('/products', body);
      setForm(EMPTY);
      setEditingId(null);
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const edit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      category: p.category,
      image: p.image,
      stock: p.stock,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (id) => {
    if (!window.confirm('Supprimer ce produit ?')) return;
    try {
      await api.delete(`/products/${id}`);
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const setStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="container">
      <h1>Administration</h1>
      {error && <p className="alert">{error}</p>}

      <h2>{editingId ? 'Modifier le produit' : 'Ajouter un produit'}</h2>
      <form onSubmit={submit} className="form grid-form">
        <input name="name" placeholder="Nom" value={form.name} onChange={change} required />
        <input name="category" placeholder="Catégorie" value={form.category} onChange={change} />
        <input name="price" type="number" step="0.01" min="0" placeholder="Prix (€)" value={form.price} onChange={change} required />
        <input name="stock" type="number" min="0" placeholder="Stock" value={form.stock} onChange={change} required />
        <input name="image" placeholder="Lien de l'image" value={form.image} onChange={change} />
        <input name="description" placeholder="Description" value={form.description} onChange={change} />
        <div className="card-row">
          <button className="btn" type="submit">{editingId ? 'Enregistrer' : 'Ajouter'}</button>
          {editingId && (
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY);
              }}
            >
              Annuler
            </button>
          )}
        </div>
      </form>

      <h2>Produits ({products.length})</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Nom</th><th>Prix</th><th>Stock</th><th></th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.price.toFixed(2)} €</td>
                <td>{p.stock}</td>
                <td>
                  <button className="link-btn" onClick={() => edit(p)}>Modifier</button>{' '}
                  <button className="link-btn danger" onClick={() => remove(p._id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Commandes ({orders.length})</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Date</th><th>Client</th><th>Total</th><th>Statut</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>{new Date(o.createdAt).toLocaleDateString('fr-FR')}</td>
                <td>{o.user?.name} ({o.user?.email})</td>
                <td>{o.total.toFixed(2)} €</td>
                <td>
                  <select value={o.status} onChange={(e) => setStatus(o._id, e.target.value)}>
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{LABELS[s]}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
