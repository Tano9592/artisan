// Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer bg-dark text-light mt-5 pt-5 pb-3">
      <div className="container">
        <div className="row">
          {/* Colonne 1 */}
          <div className="col-md-4 mb-4">
            <div className="d-flex align-items-center mb-3">
              <img
                src="/images/Logo.png"
                alt="Logo Trouve ton artisan"
                style={{ height: "100px", width: "auto" }}
                className="me-2"
              />
   
            </div>
            <p className="small text-secondary">
              Plateforme de mise en relation entre particuliers et artisans
              locaux. Trouvez un professionnel de confiance près de chez vous !
            </p>
          </div>

          {/* Colonne 2 */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Liens utiles</h6>
            <ul className="list-unstyled">
              <li><Link to="/" className="footer-link">Accueil</Link></li>
              <li><Link to="/categorie/batiment" className="footer-link">Bâtiment</Link></li>
              <li><Link to="/categorie/services" className="footer-link">Services</Link></li>
              <li><Link to="/categorie/fabrication" className="footer-link">Fabrication</Link></li>
            </ul>
          </div>

          {/* Colonne 3 */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold text-uppercase mb-3">Contact</h6>
            <ul className="list-unstyled small">
              <li>📍 Lyon, France</li>
              <li>📞 +33 6 00 00 00 00</li>
              <li>✉️ contact@trouvetonartisan.fr</li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary" />
        <p className="text-center text-secondary small mb-0">
          © {year} Trouve ton artisan — Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
