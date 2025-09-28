// src/pages/products/OtherProductsPage.jsx
import React, { useEffect, useState } from 'react';
import ProductList from '../../components/ProductList.jsx';

const OtherProductsPage = ({ addToCart }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:5000/products?category=Other');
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
            <h1>Autres Produits</h1>
            <ProductList products={products} loading={loading} error={error} addToCart={addToCart} />
        </div>
    );
};

export default OtherProductsPage;
