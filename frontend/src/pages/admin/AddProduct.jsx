import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FaUpload, FaTrash, FaSave } from 'react-icons/fa';
import { adminService } from '../../services/adminService';
import { toast } from 'react-toastify';

const AddProduct = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);

  const validationSchema = Yup.object({
    name: Yup.string().required('Product name is required'),
    description: Yup.string().required('Description is required'),
    price: Yup.number().required('Price is required').positive(),
    discountPrice: Yup.number().min(0).lessThan(Yup.ref('price')),
    category: Yup.string().required('Category is required'),
    stock: Yup.number().required('Stock is required').min(0).integer(),
    brand: Yup.string(),
    featured: Yup.boolean(),
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
      price: '',
      discountPrice: '',
      category: 'Electronics',
      stock: '',
      brand: '',
      featured: false,
      isActive: true,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const productData = {
          ...values,
          images: images.map((img) => ({ url: img.url, publicId: img.publicId })),
        };
        await adminService.createProduct(productData);
        toast.success('Product created successfully');
        navigate('/admin/products');
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to create product');
      }
    },
  });

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const formData = new FormData();
        formData.append('image', file);
        const response = await adminService.uploadImage(formData);
        return response.data;
      });

      const uploadedImages = await Promise.all(uploadPromises);
      setImages([...images, ...uploadedImages]);
      toast.success('Images uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload images');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h4 className="mb-4">Add New Product</h4>

      <form onSubmit={formik.handleSubmit}>
        <div className="row">
          <div className="col-lg-8">
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="mb-4">Basic Information</h5>

                <div className="mb-3">
                  <label className="form-label">Product Name *</label>
                  <input
                    type="text"
                    className={`form-control ${formik.touched.name && formik.errors.name ? 'is-invalid' : ''}`}
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Enter product name"
                  />
                  {formik.touched.name && formik.errors.name && (
                    <div className="invalid-feedback">{formik.errors.name}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label">Description *</label>
                  <textarea
                    className={`form-control ${formik.touched.description && formik.errors.description ? 'is-invalid' : ''}`}
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    rows="5"
                    placeholder="Enter product description"
                  />
                  {formik.touched.description && formik.errors.description && (
                    <div className="invalid-feedback">{formik.errors.description}</div>
                  )}
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Category *</label>
                    <select
                      className={`form-select ${formik.touched.category && formik.errors.category ? 'is-invalid' : ''}`}
                      name="category"
                      value={formik.values.category}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    >
                      <option value="Electronics">Electronics</option>
                      <option value="Clothing">Clothing</option>
                      <option value="Books">Books</option>
                      <option value="Home & Kitchen">Home & Kitchen</option>
                      <option value="Sports">Sports</option>
                      <option value="Beauty">Beauty</option>
                      <option value="Automotive">Automotive</option>
                      <option value="Toys">Toys</option>
                      <option value="Other">Other</option>
                    </select>
                    {formik.touched.category && formik.errors.category && (
                      <div className="invalid-feedback">{formik.errors.category}</div>
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Brand</label>
                    <input
                      type="text"
                      className="form-control"
                      name="brand"
                      value={formik.values.brand}
                      onChange={formik.handleChange}
                      placeholder="Enter brand name"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="mb-4">Pricing & Stock</h5>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Price ($) *</label>
                    <input
                      type="number"
                      step="0.01"
                      className={`form-control ${formik.touched.price && formik.errors.price ? 'is-invalid' : ''}`}
                      name="price"
                      value={formik.values.price}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="0.00"
                    />
                    {formik.touched.price && formik.errors.price && (
                      <div className="invalid-feedback">{formik.errors.price}</div>
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Discount Price ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      className={`form-control ${formik.touched.discountPrice && formik.errors.discountPrice ? 'is-invalid' : ''}`}
                      name="discountPrice"
                      value={formik.values.discountPrice}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="0.00"
                    />
                    {formik.touched.discountPrice && formik.errors.discountPrice && (
                      <div className="invalid-feedback">{formik.errors.discountPrice}</div>
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Stock Quantity *</label>
                    <input
                      type="number"
                      className={`form-control ${formik.touched.stock && formik.errors.stock ? 'is-invalid' : ''}`}
                      name="stock"
                      value={formik.values.stock}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="0"
                    />
                    {formik.touched.stock && formik.errors.stock && (
                      <div className="invalid-feedback">{formik.errors.stock}</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="mb-4">Product Images</h5>

                <div className="mb-3">
                  <label className="btn btn-primary w-100 mb-2">
                    <FaUpload className="me-2" />
                    {uploading ? 'Uploading...' : 'Upload Images'}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      disabled={uploading}
                      hidden
                    />
                  </label>
                </div>

                <div className="row g-2">
                  {images.map((img, index) => (
                    <div key={index} className="col-4 position-relative">
                      <img
                        src={img.url}
                        alt={`Product ${index + 1}`}
                        className="img-fluid rounded"
                        style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }}
                      />
                      <button
                        type="button"
                        className="btn btn-danger btn-sm position-absolute top-0 end-0 m-1 rounded-circle"
                        onClick={() => handleRemoveImage(index)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="mb-4">Settings</h5>

                <div className="form-check form-switch mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="featured"
                    checked={formik.values.featured}
                    onChange={formik.handleChange}
                    id="featured"
                  />
                  <label className="form-check-label" htmlFor="featured">
                    Featured Product
                  </label>
                </div>

                <div className="form-check form-switch mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="isActive"
                    checked={formik.values.isActive}
                    onChange={formik.handleChange}
                    id="isActive"
                  />
                  <label className="form-check-label" htmlFor="isActive">
                    Active (Visible on store)
                  </label>
                </div>
              </div>
            </div>

            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary btn-lg">
                <FaSave className="me-2" />
                Create Product
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/admin/products')}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
