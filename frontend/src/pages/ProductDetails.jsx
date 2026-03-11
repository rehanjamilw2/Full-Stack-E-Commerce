import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaHeart, FaShare, FaMinus, FaPlus } from 'react-icons/fa';
import { productService } from '../services';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productService.getProductById(id);
        setProduct(data.data);
        setSelectedImage(0);
      } catch (error) {
        toast.error('Product not found');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (product.stock > 0) {
      addToCart(product, quantity);
      toast.success(`Added ${quantity} item(s) to cart!`);
    } else {
      toast.error('Product is out of stock');
    }
  };

  const handleBuyNow = () => {
    if (product.stock > 0) {
      addToCart(product, quantity);
      navigate('/checkout');
    }
  };

  const reviewSchema = Yup.object({
    rating: Yup.number().required('Rating is required').min(1).max(5),
    comment: Yup.string().required('Comment is required').min(10),
  });

  const formik = useFormik({
    initialValues: {
      rating: 5,
      comment: '',
    },
    validationSchema: reviewSchema,
    onSubmit: async (values) => {
      try {
        await productService.addReview(id, values);
        toast.success('Review added successfully!');
        setShowReviewForm(false);
        fetchProduct(); // Refresh product data
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to add review');
      }
    },
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!product) {
    return null;
  }

  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;

  return (
    <div className="bg-light py-5">
      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/" className="text-decoration-none">Home</a></li>
            <li className="breadcrumb-item"><a href="/products" className="text-decoration-none">Products</a></li>
            <li className="breadcrumb-item active">{product.name}</li>
          </ol>
        </nav>

        <div className="card shadow-sm">
          <div className="card-body">
            <div className="row g-5">
              {/* Images */}
              <div className="col-md-6">
                <div className="mb-3">
                  <img
                    src={product.images?.[selectedImage]?.url || 'https://via.placeholder.com/500x500?text=No+Image'}
                    alt={product.name}
                    className="img-fluid rounded"
                    style={{ width: '100%', maxHeight: '500px', objectFit: 'cover' }}
                  />
                </div>
                {product.images && product.images.length > 1 && (
                  <div className="d-flex gap-2">
                    {product.images.map((img, index) => (
                      <img
                        key={index}
                        src={img.url || 'https://via.placeholder.com/100x100'}
                        alt={`${product.name} ${index + 1}`}
                        className={`rounded cursor-pointer ${selectedImage === index ? 'border border-primary' : ''}`}
                        style={{ width: '80px', height: '80px', objectFit: 'cover', cursor: 'pointer' }}
                        onClick={() => setSelectedImage(index)}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="col-md-6">
                <span className="badge bg-primary mb-2">{product.category}</span>
                <h1 className="h2 fw-bold">{product.name}</h1>

                <div className="d-flex align-items-center mb-3">
                  <div className="me-3">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={i < Math.floor(product.averageRating) ? 'text-warning' : 'text-muted'}
                      />
                    ))}
                  </div>
                  <span className="text-muted">
                    {product.averageRating.toFixed(1)} ({product.numReviews} reviews)
                  </span>
                </div>

                <div className="mb-4">
                  {hasDiscount && (
                    <span className="text-muted text-decoration-line-through h4 me-2">
                      ${product.price.toFixed(2)}
                    </span>
                  )}
                  <span className="text-primary fw-bold h3">
                    ${price.toFixed(2)}
                  </span>
                  {hasDiscount && (
                    <span className="badge bg-danger ms-2">
                      -{Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
                    </span>
                  )}
                </div>

                <p className="text-muted mb-4">{product.description}</p>

                <div className="mb-4">
                  <strong>Availability: </strong>
                  {product.stock > 0 ? (
                    <span className="text-success">In Stock ({product.stock} available)</span>
                  ) : (
                    <span className="text-danger">Out of Stock</span>
                  )}
                </div>

                <div className="mb-4">
                  <strong>Brand: </strong>
                  <span className="text-muted">{product.brand}</span>
                </div>

                {/* Quantity */}
                <div className="mb-4">
                  <label className="form-label fw-bold">Quantity:</label>
                  <div className="d-flex align-items-center" style={{ maxWidth: '150px' }}>
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <FaMinus />
                    </button>
                    <input
                      type="number"
                      className="form-control text-center mx-2"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, parseInt(e.target.value) || 1)))}
                      min="1"
                      max={product.stock}
                    />
                    <button
                      className="btn btn-outline-secondary"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      disabled={quantity >= product.stock}
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="d-grid gap-2">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                  >
                    <FaShoppingCart className="me-2" />
                    Add to Cart
                  </button>
                  <button
                    className="btn btn-warning btn-lg"
                    onClick={handleBuyNow}
                    disabled={product.stock === 0}
                  >
                    Buy Now
                  </button>
                </div>

                {/* Share */}
                <div className="mt-4">
                  <button className="btn btn-outline-secondary me-2">
                    <FaHeart className="me-2" /> Wishlist
                  </button>
                  <button className="btn btn-outline-secondary">
                    <FaShare className="me-2" /> Share
                  </button>
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="mt-5">
              <h3 className="fw-bold mb-4">Customer Reviews</h3>

              {user && !showReviewForm && (
                <button
                  className="btn btn-primary mb-4"
                  onClick={() => setShowReviewForm(true)}
                >
                  Write a Review
                </button>
              )}

              {showReviewForm && (
                <div className="card mb-4">
                  <div className="card-body">
                    <h5 className="card-title mb-3">Write Your Review</h5>
                    <form onSubmit={formik.handleSubmit}>
                      <div className="mb-3">
                        <label className="form-label">Rating</label>
                        <div className="d-flex gap-2">
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <FaStar
                              key={rating}
                              className={rating <= formik.values.rating ? 'text-warning' : 'text-muted'}
                              style={{ cursor: 'pointer', fontSize: '24px' }}
                              onClick={() => formik.setFieldValue('rating', rating)}
                            />
                          ))}
                        </div>
                        {formik.touched.rating && formik.errors.rating && (
                          <div className="text-danger small">{formik.errors.rating}</div>
                        )}
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Comment</label>
                        <textarea
                          className={`form-control ${formik.touched.comment && formik.errors.comment ? 'is-invalid' : ''}`}
                          rows="4"
                          value={formik.values.comment}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          name="comment"
                          placeholder="Share your experience with this product..."
                        />
                        {formik.touched.comment && formik.errors.comment && (
                          <div className="invalid-feedback">{formik.errors.comment}</div>
                        )}
                      </div>
                      <div className="d-flex gap-2">
                        <button type="submit" className="btn btn-primary">Submit Review</button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => setShowReviewForm(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {product.reviews && product.reviews.length > 0 ? (
                <div className="row g-4">
                  {product.reviews.map((review, index) => (
                    <div key={index} className="col-md-6">
                      <div className="card">
                        <div className="card-body">
                          <div className="d-flex justify-content-between mb-2">
                            <h6 className="card-title mb-0">{review.name}</h6>
                            <div>
                              {[...Array(5)].map((_, i) => (
                                <FaStar
                                  key={i}
                                  className={i < review.rating ? 'text-warning' : 'text-muted'}
                                  size={14}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="card-text text-muted small mb-0">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </p>
                          <p className="card-text mt-2">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No reviews yet. Be the first to review this product!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
