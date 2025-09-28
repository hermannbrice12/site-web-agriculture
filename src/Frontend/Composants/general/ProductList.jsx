// src/pages/products/ProductList.jsx
import React from 'react';

const ProductList = ({ products = [], loading, error, addToCart }) => {
    if (loading) return <p>Chargement...</p>;
    if (error) return <p>Erreur : {error}</p>;
    if (!products || !products.length) return <p>Aucun produit trouvé.</p>;

    return (
        <div className="product-list">
            {products.map((product) => {
                const price = parseFloat(product.price);
                return (
                    <div key={product.id} className="product-card">
                        <h3>{product.name}</h3>
                        <p>Quantité : {product.quantity} {product.unit}</p>
                        <p>Prix : {isNaN(price) ? 'Prix non disponible' : `${price.toFixed(2)}€`}</p>
                        <p>{product.description}</p>
                        <button onClick={() => addToCart(product)}>Ajouter au panier</button>
                    </div>
                );
            })}
        </div>
    );
};

export default ProductList;