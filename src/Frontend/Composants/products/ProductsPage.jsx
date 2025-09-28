// src/components/ProductsPage.jsx
import React, { useState, useEffect } from 'react';
import { useCart } from 'react-use-cart';
import '../../CSS/ProductsPage.css';
import Header from "../general/Header2.jsx";  // Import Header component

const ProductsPage = () => {
    const [categories] = useState(["Fruit", "Légume", "Produit Animal", "Autre"]);
    const [products, setProducts] = useState([]);          // Holds the full list of products
    const [filteredProducts, setFilteredProducts] = useState([]);  // Holds the filtered products for display
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [message, setMessage] = useState('');

    const { addItem } = useCart();

    // Load products from localStorage on mount
    useEffect(() => {
        const storedProducts = JSON.parse(localStorage.getItem('products')) || [];
        setProducts(storedProducts);           // Set the full product list
        setFilteredProducts(storedProducts);   // Initially show all products
    }, []);

    // Filter products by selected category
    const fetchProductsByCategory = (category) => {
        setSelectedCategory(category);
        
        if (category) {
            // Filter products by the selected category
            const filtered = products.filter(product => product.category === category);
            setFilteredProducts(filtered);
        } else {
            // If no category is selected, show all products
            setFilteredProducts(products);
        }
    };

    // Add product to cart with available quantity check
    const handleAddToCart = (product) => {
        const productId = product.id || `${product.name}-${Math.random().toString(36).substr(2, 9)}`;
        
        addItem({
            id: productId,
            title: product.name,
            price: product.price,
            quantity: 1,
            quantityAvailable: product.quantity,  // ensure cart has stock limit
            img: product.img || '',
            unit: product.unit,
            description: product.description
        });
        alert(`${product.name} ajouté au panier !`);
    };

    return (
        <div className="products-page">
            <Header />
            <div className="espace"></div>
            {message && <p className="message">{message}</p>}

            <div className="category-buttons">
                <button onClick={() => fetchProductsByCategory(null)}>Tous les produits</button>
                {categories.map((category) => (
                    <button key={category} onClick={() => fetchProductsByCategory(category)}>
                        {category}
                    </button>
                ))}
            </div>

            <div className="product-list">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product, index) => (
                        <div key={index} className="product-card">
                            <h3 className="product-name">{product.name}</h3>
                            <p className="product-price">Prix : {Number(product.price).toFixed(2)}€</p>
                            <p className="product-quantity">Quantité : {product.quantity} {product.unit}</p>
                            <p className="product-description">{product.description}</p>
                            <button 
                                className="add-to-cart-button" 
                                onClick={() => handleAddToCart(product)}
                            >
                                Ajouter au panier
                            </button>
                        </div>
                    ))
                ) : (
                    <p>Aucun produit disponible {selectedCategory ? `dans ${selectedCategory}` : ''}.</p>
                )}
            </div>
        </div>
    );
};

export default ProductsPage;
