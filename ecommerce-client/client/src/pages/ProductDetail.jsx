import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { errorMessage } from '../api';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then(({ data }) => setProduct(data))
      .catch((err) => setError(errorMessage(err)));
  }, [id]);

  if (error) return <div className="container"><p className="alert">{error}</p></div>;
  if (!product) return <div className="container"><p className="muted">Chargement...</p></div>;

  const out = product.stock === 0;

  return (
    <div className="container">
      <Link to="/" className="muted">Retour à la boutique</Link>
      <div className="detail">
        <img src={product.image} alt={product.name} />
        <div>
          <h1>{product.name}</h1>
          <p className="muted">{product.category}</p>
          <p>{product.description}</p>
          <p className="price">{product.price.toFixed(2)} €</p>
          <p className="muted">{out ? 'Produit épuisé' : `${product.stock} en stock`}</p>
          {!out && (
            <div className="card-row">
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                style={{ width: 80 }}
              />
              <button
                className="btn"
                onClick={() => {
                  addItem(product, quantity);
                  setAdded(true);
                }}
              >
                Ajouter au panier
              </button>
            </div>
          )}
          {added && (
            <p className="ok">
              Ajouté au panier. <Link to="/cart">Voir le panier</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
