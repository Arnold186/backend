// ProductForm.tsx
import React, { useState } from 'react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  published: string;
}

const ProductForm: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    description: '',
    price: '',
    published: ''
  });
  
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.id || !formData.name || !formData.description || !formData.price || !formData.published) {
      setMessage('Please fill in all fields');
      setIsError(true);
      return;
    }
    
    // Check if ID already exists
    if (products.some(product => product.id === parseInt(formData.id))) {
      setMessage('Product ID already exists');
      setIsError(true);
      return;
    }
    
    // Add new product
    const newProduct: Product = {
      id: parseInt(formData.id),
      name: formData.name,
      description: formData.description,
      price: formData.price,
      published: formData.published
    };
    
    setProducts([...products, newProduct]);
    
    // Reset form and show success message
    setFormData({
      id: '',
      name: '',
      description: '',
      price: '',
      published: ''
    });
    
    setMessage('Product added successfully!');
    setIsError(false);
    
    // Clear message after 3 seconds
    setTimeout(() => {
      setMessage('');
    }, 3000);
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <header className="form-header">
          <h1>Welcome to E&A Shopping</h1>
          <p>Add a new product to our catalog</p>
        </header>
        
        {message && (
          <div className={`message ${isError ? 'error' : 'success'}`}>
            {message}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="id">Product ID</label>
              <input
                type="number"
                id="id"
                name="id"
                value={formData.id}
                onChange={handleInputChange}
                placeholder="Enter product ID"
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="name">Product Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter product name"
                className="form-input"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter product description"
              className="form-textarea"
              rows={4}
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Price</label>
              <input
                type="text"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="Enter price (e.g., $10.00)"
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="published">Published Date</label>
              <input
                type="text"
                id="published"
                name="published"
                value={formData.published}
                onChange={handleInputChange}
                placeholder="Enter published date (e.g., 2nd May)"
                className="form-input"
              />
            </div>
          </div>
          
          <button type="submit" className="submit-button">
            <span>Add Product</span>
            <svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;