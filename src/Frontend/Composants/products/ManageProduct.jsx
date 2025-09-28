import React, { useState, useEffect } from 'react';
import '../../CSS/ManageProduct.css';

const ManageProducts = () => {
    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);
    const [denialReason, setDenialReason] = useState('');
    const [message, setMessage] = useState('');
    const [showDenialReason, setShowDenialReason] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:5000/products');
                if (!response.ok) throw new Error('Échec du chargement des produits');
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                console.error('Erreur lors du chargement des produits :', error);
                setMessage('Impossible de charger les produits. Veuillez réessayer plus tard.');
            }
        };

        fetchProducts();
    }, []);

    const handleEditClick = (product) => {
        setEditingProduct(product);
        setDenialReason('');
        setShowDenialReason(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditingProduct((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        try {
            const response = await fetch(`http://localhost:5000/edit-product/${editingProduct.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editingProduct),
            });

            const result = await response.json();
            setMessage(result.message || result.error);

            if (response.ok) {
                setProducts(products.map((product) => (product.id === editingProduct.id ? editingProduct : product)));
                setEditingProduct(null);
                setDenialReason('');
                setShowDenialReason(null);
            }
        } catch (error) {
            console.error('Erreur lors de la mise à jour du produit :', error);
            setMessage('Échec de la mise à jour du produit.');
        }
    };

    const handleAllow = async (id) => {
        try {
            const response = await fetch(`http://localhost:5000/allow-product/${id}`, {
                method: 'POST',
            });

            const result = await response.json();
            setMessage(result.message || result.error);

            if (response.ok) {
                setProducts(products.map((product) => (product.id === id ? { ...product, status: 'autorisé' } : product)));
            }
        } catch (error) {
            console.error('Erreur lors de l\'autorisation du produit :', error);
            setMessage('Échec de l\'autorisation du produit.');
        }
    };

    const handleDeny = async (id) => {
        if (!denialReason) {
            alert('Veuillez fournir une raison pour le refus.');
            return;
        }

        try {
            const response = await fetch(`http://localhost:5000/deny-product/${id}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ reason: denialReason }),
            });

            const result = await response.json();
            setMessage(result.message || result.error);

            if (response.ok) {
                setProducts(products.map((product) => (product.id === id ? { ...product, status: 'refusé', reason: denialReason } : product)));
                setDenialReason('');
                setShowDenialReason(null);
            }
        } catch (error) {
            console.error('Erreur lors du refus du produit :', error);
            setMessage('Échec du refus du produit.');
        }
    };

    const handleRevertToPending = async (id) => {
        try {
            const response = await fetch(`http://localhost:5000/revert-to-pending/${id}`, {
                method: 'POST',
            });

            const result = await response.json();
            setMessage(result.message || result.error);

            if (response.ok) {
                setProducts(products.map((product) => (product.id === id ? { ...product, status: 'en attente', reason: null } : product)));
            }
        } catch (error) {
            console.error('Erreur lors du retour à l\'état en attente :', error);
            setMessage('Échec du retour à l\'état en attente.');
        }
    };

    return (
        <div className="manage-products">
            <h2>Gérer les Produits</h2>
            {message && <p className="message">{message}</p>}
            <table>
                <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Catégorie</th>
                        <th>Quantité</th>
                        <th>Unité</th>
                        <th>Prix</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <tr key={product.id}>
                            <td>
                                {editingProduct && editingProduct.id === product.id ? (
                                    <input
                                        type="text"
                                        name="name"
                                        value={editingProduct.name}
                                        onChange={handleInputChange}
                                    />
                                ) : (
                                    product.name
                                )}
                            </td>
                            <td>
                                {editingProduct && editingProduct.id === product.id ? (
                                    <select
                                        name="category"
                                        value={editingProduct.category}
                                        onChange={handleInputChange}
                                    >
                                        <option value="Fruit">Fruit</option>
                                        <option value="Légume">Légume</option>
                                        <option value="Produit Animal">Produit Animal</option>
                                        <option value="Autre">Autre</option>
                                    </select>
                                ) : (
                                    product.category
                                )}
                            </td>
                            <td>
                                {editingProduct && editingProduct.id === product.id ? (
                                    <input
                                        type="number"
                                        name="quantity"
                                        value={editingProduct.quantity}
                                        onChange={handleInputChange}
                                    />
                                ) : (
                                    product.quantity
                                )}
                            </td>
                            <td>
                                {editingProduct && editingProduct.id === product.id ? (
                                    <select
                                        name="unit"
                                        value={editingProduct.unit}
                                        onChange={handleInputChange}
                                    >
                                        <option value="Kg">Kilogramme (Kg)</option>
                                        <option value="L">Litre (L)</option>
                                        <option value="Unit">Unité</option>
                                    </select>
                                ) : (
                                    product.unit
                                )}
                            </td>
                            <td>
                                {editingProduct && editingProduct.id === product.id ? (
                                    <input
                                        type="number"
                                        name="price"
                                        value={editingProduct.price}
                                        onChange={handleInputChange}
                                    />
                                ) : (
                                    product.price
                                )}
                            </td>
                            <td>
                                {editingProduct && editingProduct.id === product.id ? (
                                    <input
                                        type="text"
                                        name="description"
                                        value={editingProduct.description}
                                        onChange={handleInputChange}
                                    />
                                ) : (
                                    product.description
                                )}
                            </td>
                            <td>
                                {product.status}
                                {product.reason && <div>Raison: {product.reason}</div>}
                            </td>
                            <td>
                                {editingProduct && editingProduct.id === product.id ? (
                                    <button onClick={handleSave}>Enregistrer</button>
                                ) : (
                                    <>
                                        <button onClick={() => handleEditClick(product)}>Modifier</button>
                                        <button onClick={() => handleAllow(product.id)}>Autoriser</button>
                                        <button onClick={() => { handleDeny(product.id); setShowDenialReason(product.id); }}>Refuser</button>
                                        {showDenialReason === product.id && (
                                            <textarea
                                                value={denialReason}
                                                onChange={(e) => setDenialReason(e.target.value)}
                                                placeholder="Entrez la raison du refus"
                                            />
                                        )}
                                        {product.status === 'refusé' && (
                                            <button onClick={() => handleRevertToPending(product.id)}>Revenir à en attente</button>
                                        )}
                                        {product.status === 'autorisé' && (
                                            <button onClick={() => handleRevertToPending(product.id)}>Revenir à en attente</button>
                                        )}
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ManageProducts;
