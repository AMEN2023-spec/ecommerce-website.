import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const out = product.stock === 0;

  return (
    <article className="card">
      <Link to={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="card-body">
        <Link to={`/product/${product._id}`} className="card-title">{product.name}</Link>
        <p className="muted">{product.category}</p>
        <div className="card-row">
          <strong>{product.price.toFixed(2)} €</strong>
          <button className="btn small" disabled={out} onClick={() => addItem(product)}>
            {out ? 'Épuisé' : 'Ajouter au panier'}
          </button>
        </div>
      </div>
    </article>
  );
}
