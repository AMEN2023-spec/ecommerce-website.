import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['audio', 'wearables', 'accessoires'];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .get('/products', { params: { search, category, page, limit: 8 } })
      .then(({ data }) => {
        setProducts(data.products);
        setPages(data.pages);
      })
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [search, category, page]);

  return (
    <div className="container">
      <h1>Matériel pour travailler, jouer et écouter</h1>
      <div className="filters">
        <input
          type="search"
          placeholder="Rechercher un produit"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          <option value="">Toutes les catégories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {error && <p className="alert">{error}</p>}
      {loading && <p className="muted">Chargement des produits...</p>}
      {!loading && !error && products.length === 0 && (
        <p className="muted">Aucun produit ne correspond. Essayez un autre mot ou une autre catégorie.</p>
      )}

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>

      {pages > 1 && (
        <div className="pagination">
          <button className="btn ghost" disabled={page === 1} onClick={() => setPage(page - 1)}>
            Page précédente
          </button>
          <span>Page {page} sur {pages}</span>
          <button className="btn ghost" disabled={page === pages} onClick={() => setPage(page + 1)}>
            Page suivante
          </button>
        </div>
      )}
    </div>
  );
}
