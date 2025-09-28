import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom"; // Importer useLocation et useNavigate
import "../../CSS/Connected.css";
import Header from "../general/Header2";

const DashboardClient = () => {
  const location = useLocation();
  const navigate = useNavigate(); // Initialiser useNavigate pour la déconnexion

  // Utilisateur connecté (par défaut 'Client')
  const utilisateurConnecte = location.state?.utilisateur || "Client";
  const emailUtilisateur = location.state?.email || "client@example.com";

  const [user, setUser] = useState({
    nom: utilisateurConnecte,
    email: emailUtilisateur,
  });

  const [showModal, setShowModal] = useState(false);
  const [nouveauNom, setNouveauNom] = useState(user.nom);
  const [nouveauEmail, setNouveauEmail] = useState(user.email);

  const produitsAchetes = [
    { id: 1, nom: "Pommes rouges", quantite: 3, prix: "12€" },
    { id: 2, nom: "Laine légère", quantite: 3, prix: "35€" },
    { id: 3, nom: "Bananes", quantite: 3, prix: "10€" },
  ];

  // Vérification de la connexion lors du chargement du Dashboard
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const storedUser = JSON.parse(localStorage.getItem("userData"));

    // Si l'utilisateur n'est pas connecté, rediriger vers la page de connexion
    if (isLoggedIn !== "true" || !storedUser) {
      navigate("/login");
    } else {
      // Si l'utilisateur est connecté, mettre à jour les informations depuis le localStorage
      setUser({
        nom: storedUser.utilisateur,
        email: storedUser.email,
      });
    }
  }, [navigate]);

  const handleSave = () => {
    setUser({ ...user, nom: nouveauNom, email: nouveauEmail });
    setShowModal(false);

    // Mettre à jour les informations de l'utilisateur dans localStorage
    const storedUser = JSON.parse(localStorage.getItem("userData"));
    storedUser.utilisateur = nouveauNom;
    storedUser.email = nouveauEmail;
    localStorage.setItem("userData", JSON.stringify(storedUser)); // Mettre à jour les données utilisateur
  };

  // Fonction de déconnexion
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn"); // Supprimer l'état de connexion du localStorage
    navigate("/login"); // Rediriger vers la page de connexion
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

        <h2>Vos produits achetés :</h2>
        <ul className="produitsachetés">
          {produitsAchetes.map((produit) => (
            <li key={produit.id}>
              {produit.nom} : {produit.quantite} - {produit.prix}
            </li>
          ))}
        </ul>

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
              <button onClick={handleSave}>Enregistrer</button>
              <button onClick={() => setShowModal(false)}>Annuler</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardClient;
