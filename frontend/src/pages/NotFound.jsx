import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center text-center"
      style={{
        height: "80vh",
        background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
      }}
    >
      <h1
        style={{
          fontSize: "6rem",
          fontWeight: "800",
          color: "#2563eb",
          marginBottom: "0.5rem",
        }}
      >
        404
      </h1>
      <h2 className="fw-semibold mb-3">Oups ! Page introuvable</h2>
      <p className="text-muted mb-4" style={{ maxWidth: "400px" }}>
        La page que vous recherchez n’existe pas ou a été déplacée.  
        Essayez de revenir à l’accueil pour continuer votre navigation.
      </p>
      <Link
        to="/"
        className="btn btn-primary px-4 py-2"
        style={{
          borderRadius: "30px",
          fontWeight: 500,
        }}
      >
        ⬅ Retour à l’accueil
      </Link>
    </div>
  );
}
