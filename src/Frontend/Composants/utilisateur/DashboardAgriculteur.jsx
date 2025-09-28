import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "../../CSS/ConnectedAgri.css";
import Header from "../general/Header2";

const DashboardAgriculteur = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    nom: "Agriculteur", 
    email: "exemple.agriculteur@example.com",
  });

  const [showModal, setShowModal] = useState(false);
  const [nouveauNom, setNouveauNom] = useState(user.nom);
  const [nouveauEmail, setNouveauEmail] = useState(user.email);
  const [produitsVendus, setProduitsVendus] = useState([]);

  useEffect(() => {
    // Si l'utilisateur est connecté, récupère les données de l'utilisateur
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
      const storedUser = JSON.parse(localStorage.getItem("userData"));
      if (storedUser) {
        setUser(storedUser);
      }
    } else {
      navigate("/login"); // Rediriger vers la page de connexion si l'utilisateur n'est pas connecté
    }

    const storedProducts = JSON.parse(localStorage.getItem('products')) || [];
    setProduitsVendus(storedProducts);
  }, [navigate]);

  const handleSaveProfile = () => {
    setUser({ ...user, nom: nouveauNom, email: nouveauEmail });
    localStorage.setItem("userData", JSON.stringify({ ...user, nom: nouveauNom, email: nouveauEmail }));
    setShowModal(false);
  };

  const handleDeleteProduit = (id) => {
    const updatedProducts = produitsVendus.filter((produit) => produit.id !== id);
    setProduitsVendus(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const handleLogout = () => {
    // Supprimer seulement l'état de connexion du localStorage
    localStorage.removeItem("isLoggedIn");
    // Laisser les informations de l'utilisateur (userData) intactes
    // localStorage.removeItem("userData"); // Ne pas enlever "userData"
    
    // Rediriger vers la page de connexion
    navigate("/login");
  };
  

  return (
    <div>
      <Header />
      <div className="dashboard-container">
        <h1>Bienvenue, {user.nom} !</h1>

        <div className="profile-section">
          <button onClick={() => setShowModal(true)}>Modifier profil</button>
          <button onClick={handleLogout}>Déconnexion</button> {/* Bouton de déconnexion */}
        </div>

        <h2>Vos produits en vente :</h2>
        <ul className="produitsvendus">
          {produitsVendus.map((produit) => (
            <li key={produit.id}>
              {produit.name} : {produit.quantity} {produit.unit} - {produit.price}€
              <button onClick={() => handleDeleteProduit(produit.id)}>Supprimer</button>
            </li>
          ))}
        </ul>

        <div>
          <Link to="/addproduct" className="btn-ajout">Ajouter des produits</Link>

          {showModal && (
            <div className="modal">
              <div className="modal-content">
                <h3>Modifier les informations utilisateur</h3>
                <label>
                  Nom :
                  <input
                    type="text"
                    value={nouveauNom}
                    onChange={(e) => setNouveauNom(e.target.value)}
                  />
                </label>
                <label>
                  Email :
                  <input
                    type="email"
                    value={nouveauEmail}
                    onChange={(e) => setNouveauEmail(e.target.value)}
                  />
                </label>
                <button onClick={handleSaveProfile}>Enregistrer</button>
                <button onClick={() => setShowModal(false)}>Annuler</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardAgriculteur;
