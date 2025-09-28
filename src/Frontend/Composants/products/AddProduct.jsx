// src/components/AddProduct.jsx
import React, { useState, useEffect } from 'react';
import '../../CSS/AddProduct.css';
import Header from "../general/Header2.jsx";  // Import Header component

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    unit: '',
    price: '',
    description: '',
    img: null // Optional image as file
  });
  const [message, setMessage] = useState('');
  const [products, setProducts] = useState([]);

  const allowedCategories = ["Fruit", "Légume", "Produit Animal", "Autre"];

  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem('products')) || [];
    setProducts(storedProducts);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, img: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!allowedCategories.includes(formData.category)) {
      setMessage(`Catégorie invalide. Les catégories autorisées sont : ${allowedCategories.join(', ')}.`);
      return;
    }

    // Create new product with a unique ID and optional image
    const newProduct = { 
      ...formData, 
      id: Date.now().toString() // Unique ID
    };
    
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));

    setMessage('Produit ajouté avec succès!');
    setFormData({
      name: '',
      category: '',
      quantity: '',
      unit: '',
      price: '',
      description: '',
      img: null // Clear the file field
    });
  };

  return (
    <div className="form-container">
      <Header />  {/* Add Header component here */}
      
      <h2>Ajouter un produit</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nom du produit :</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Entrez le nom du produit"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Catégorie :</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Sélectionnez une catégorie</option>
            {allowedCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="quantity">Quantité :</label>
          <input
            type="text"
            id="quantity"
            name="quantity"
            placeholder="Entrez la quantité"
            value={formData.quantity}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="unit">Unité :</label>
          <select
            id="unit"
            name="unit"
            value={formData.unit}
            onChange={handleChange}
            required
          >
            <option value="">Sélectionnez une unité</option>
            <option value="Kg">Kilogramme (Kg)</option>
            <option value="L">Litre (L)</option>
            <option value="Unit">Unité</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="price">Prix :</label>
          <input
            type="number"
            step="0.01"
            id="price"
            name="price"
            placeholder="Entrez le prix"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description :</label>
          <textarea
            id="description"
            name="description"
            placeholder="Entrez la description du produit"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="img">Image (optionnelle) :</label>
          <input
            type="file"
            id="img"
            name="img"
            onChange={handleFileChange}
          />
        </div>
        <button type="submit">Ajouter le produit</button>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default AddProduct;
