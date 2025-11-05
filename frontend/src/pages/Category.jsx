import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function Category() {
  const { slug } = useParams();
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError(false);

    fetch(`http://localhost:4000/api/artisans?category=${encodeURIComponent(slug)}`)
      .then((r) => {
        if (!r.ok) throw new Error("Erreur API");
        return r.json();
      })
      .then((data) => {
        if (!data || data.length === 0) {
          // Si la catégorie est vide → on affiche une page d’erreur dédiée
          setError(true);
        } else {
          setArtisans(data);
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading)
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3 text-muted">Chargement des artisans...</p>
      </div>
    );

  if (error)
    return (
      <div className="text-center py-5">
        <h2 className="fw-bold text-danger mb-3">
          😕 Catégorie introuvable ou vide
        </h2>
        <p className="text-muted">
          Aucun artisan trouvé pour cette catégorie.
        </p>
        <button
          className="btn btn-primary mt-3"
          onClick={() => nav("/")}
          style={{ borderRadius: "30px" }}
        >
          Retour à l’accueil
        </button>
      </div>
    );

  return (
    <div className="container my-5 fade-in">
      <h1 className="fw-bold text-center mb-4 text-capitalize">
        {slug.replace("-", " ")}
      </h1>
      <div className="d-flex flex-wrap justify-content-center gap-4">
        {artisans.map((a) => (
          <Link
            key={a.id}
            to={`/artisan/${a.id}`}
            className="card text-decoration-none text-dark shadow-sm"
            style={{
              width: "260px",
              borderRadius: "16px",
              overflow: "hidden",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow =
                "0 10px 20px rgba(0, 0, 0, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 12px rgba(0, 0, 0, 0.1)";
            }}
          >
            <img
              src={a.imageUrl}
              className="card-img-top"
              alt={a.name}
              style={{ height: "180px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold">{a.name}</h5>
              <p className="card-text text-muted">{a.job}</p>
              <div className="text-warning mb-2">
                {"★".repeat(Math.round(a.rating))}
              </div>
              <small className="text-secondary">{a.city}</small>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
