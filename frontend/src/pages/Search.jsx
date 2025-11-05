import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";

export default function Search() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // 🔍 Récupération du mot clé depuis l’URL (ex : ?q=Jean)
  const query = new URLSearchParams(location.search).get("q");

  useEffect(() => {
    if (!query) return;

    setLoading(true);
    fetch(`http://localhost:4000/api/artisans?q=${encodeURIComponent(query)}`)
      .then((r) => r.json())
      .then((data) => {
        setResults(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [query]);

  if (loading) return <div className="container my-5">Chargement...</div>;

  return (
    <div className="container my-5">
      <h1 className="mb-4">Résultats pour “{query}”</h1>

      {results.length === 0 ? (
        <p>Aucun artisan trouvé pour cette recherche.</p>
      ) : (
        <div className="row">
          {results.map((a) => (
            <div key={a.id} className="col-sm-6 col-md-4 mb-4">
              <Link
                to={`/artisan/${a.id}`}
                className="card text-decoration-none text-dark h-100 shadow-sm"
                style={{ borderRadius: "12px", overflow: "hidden" }}
              >
                {/* 🖼️ Image artisan avec fallback */}
                <img
                  src={
                    a.imageUrl
                      ? a.imageUrl.startsWith("/images/")
                        ? a.imageUrl
                        : `/images/${a.imageUrl}`
                      : "/images/default.jpg"
                  }
                  alt={a.name}
                  className="card-img-top"
                  style={{
                    height: 200,
                    objectFit: "cover",
                    backgroundColor: "#f1f5f9",
                  }}
                  onError={(e) => (e.target.src = "/images/default.jpg")}
                />

                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{a.name}</h5>
                  <p className="card-text text-muted">{a.job}</p>
                </div>

                <div className="card-footer text-muted d-flex justify-content-between">
                  <span className="text-warning">
                    {"★".repeat(Math.round(a.rating))}
                  </span>
                  <span>{a.city}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
