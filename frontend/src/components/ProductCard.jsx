import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.stock > 0) {
      addToCart(product, 1);
      toast.success('Added to cart!');
    } else {
      toast.error('Out of stock');
    }
  };

  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;

  return (
    <div className="card h-100">
      <Link to={`/product/${product._id}`} className="text-decoration-none">
        <div className="position-relative">
          <img
            src={product.images?.[0]?.url || 'https://via.placeholder.com/300x300?text=No+Image'}
            alt={product.name}
            className="card-img-top"
            style={{ height: '250px', objectFit: 'cover' }}
          />
          {hasDiscount && (
            <span className="badge bg-danger position-absolute top-0 start-0 m-2">
              -{Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
            </span>
          )}
          {product.stock === 0 && (
            <span className="badge bg-secondary position-absolute top-0 end-0 m-2">
              Out of Stock
            </span>
          )}
        </div>
        <div className="card-body d-flex flex-column">
          <h6 className="card-title text-dark mb-2">{product.name}</h6>
          <p className="text-muted small mb-2">{product.category}</p>
          
          <div className="mb-2">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={i < Math.floor(product.averageRating) ? 'text-warning' : 'text-muted'}
                size={14}
              />
            ))}
            <span className="text-muted small ms-1">
              ({product.numReviews || 0})
            </span>
          </div>

          <div className="mt-auto">
            <div className="d-flex align-items-center mb-3">
              {hasDiscount && (
                <span className="text-muted text-decoration-line-through me-2">
                  ${product.price.toFixed(2)}
                </span>
              )}
              <span className="h5 mb-0 text-primary fw-bold">
                ${price.toFixed(2)}
              </span>
            </div>

            <button
              className="btn btn-primary w-100"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <FaShoppingCart className="me-2" />
              {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
