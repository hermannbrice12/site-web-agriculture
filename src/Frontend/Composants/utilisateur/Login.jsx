import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../CSS/Login.css";
import Header from "../general/Header2";

const FormulaireConnexion = () => {
  const [utilisateur, setUtilisateur] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [message, setMessage] = useState(""); // Pour afficher les messages d'erreur ou de succès
  const [role, setRole] = useState(""); // Pour stocker le rôle de l'utilisateur

  const navigate = useNavigate();

  // Identifiants hard-coded
  const defaultUsers = [
    { utilisateur: "client123", motDePasse: "clientPass", role: "Client" },
    {
      utilisateur: "agriculteur123",
      motDePasse: "agriPass",
      role: "Agriculteur",
    },
  ];

  // Vérifier si l'utilisateur est déjà connecté au chargement du composant
  useEffect(() => {
      const isLoggedIn = localStorage.getItem("isLoggedIn");
      if (isLoggedIn === "true") {
      const storedUser = JSON.parse(localStorage.getItem("currentUser")); // Utiliser "currentUser"
      if (storedUser) {
        setRole(storedUser.role);
        navigate(
          storedUser.role === "Agriculteur"
            ? "/agriculteur-dashboard"
            : "/client-dashboard"
        );
      }
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Vérifier d'abord les utilisateurs hard-coded
    const hardcodedUser = defaultUsers.find(
      (user) =>
        user.utilisateur === utilisateur && user.motDePasse === motDePasse
    );

    if (hardcodedUser) {
      // Connexion réussie pour l'utilisateur hard-coded
      setMessage("Connexion réussie !");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify(hardcodedUser));
      setRole(hardcodedUser.role);

      // Redirection en fonction du rôle
      navigate(
        hardcodedUser.role === "Agriculteur"
          ? "/agriculteur-dashboard"
          : "/client-dashboard"
      );
      return;
    }

    // Si l'utilisateur n'est pas hard-coded, vérifier les utilisateurs enregistrés
    const users = JSON.parse(localStorage.getItem("usersData")) || [];
    const foundUser = users.find(
      (user) =>
        user.utilisateur === utilisateur && user.motDePasse === motDePasse
    );

    if (foundUser) {
      // Connexion réussie pour un utilisateur enregistré
      setMessage("Connexion réussie !");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      setRole(foundUser.role);

      // Redirection en fonction du rôle
      navigate(
        foundUser.role === "Agriculteur"
          ? "/agriculteur-dashboard"
          : "/client-dashboard"
      );
    } else {
      // Message d'erreur si les identifiants sont incorrects
      setMessage("Erreur: Nom d'utilisateur ou mot de passe incorrect.");
    }
  };
  return (
    <div>
      <Header />
      <form className="FormRegister" onSubmit={handleSubmit}>
        <h2 className="Registerh2">Se connecter</h2>
        <div>
          <label htmlFor="utilisateur">Nom d'utilisateur:</label>
          <input
            type="text"
            id="utilisateur"
            value={utilisateur}
            onChange={(e) => setUtilisateur(e.target.value)}
            placeholder="Entrez votre nom d'utilisateur"
            required
          />
        </div>

        <div>
          <label htmlFor="motDePasse">Mot de passe:</label>
          <input
            type="password"
            id="motDePasse"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            placeholder="Entrez votre mot de passe"
            required
          />
        </div>

        <button type="submit">Se connecter</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
};

export default FormulaireConnexion;
