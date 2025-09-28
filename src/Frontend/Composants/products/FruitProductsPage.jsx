// src/pages/products/FruitProductsPage.jsx
import React, { useEffect, useState } from 'react';
import ProductList from '../../components/ProductList.jsx';

const FruitProductsPage = ({ addToCart }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:5000/products?category=Fruit');
                const data = await response.json();
                setProducts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div>
            <h1>Produits Fruits</h1>
            <ProductList products={products} loading={loading} error={error} addToCart={addToCart} />
        </div>
    );
};

export default FruitProductsPage;
