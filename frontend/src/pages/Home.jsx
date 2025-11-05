import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const artisans = [
    {
      id: 1,
      name: "Jean Dupont",
      job: "Électricien",
      city: "Lyon",
      rating: 5,
      imageUrl: "/images/electricien.jpg",
    },
    {
      id: 2,
      name: "Pierre Martin",
      job: "Charpentier",
      city: "Grenoble",
      rating: 5,
      imageUrl: "/images/charpentier.jpg",
    },
    {
      id: 3,
      name: "SARL Dubois",
      job: "Plombier",
      city: "Saint-Étienne",
      rating: 4,
      imageUrl: "/images/plombier.jpg",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "#f9fafc",
        fontFamily: "Graphik, sans-serif",
      }}
    >
      {/* -------------------- HERO SECTION -------------------- */}
      <section
        className="text-center py-5 fade-in"
        style={{
          background: "linear-gradient(180deg, #f1f5f9 0%, #ffffff 100%)",
          padding: "100px 20px",
        }}
      >
        <h1
          className="fw-bold mb-3"
          style={{
            fontSize: "3rem",
            color: "#0f172a",
          }}
        >
          Trouvez le bon artisan près de chez vous
        </h1>
        <p
          style={{
            fontSize: "1.2rem",
            color: "#475569",
            maxWidth: "750px",
            margin: "0 auto",
          }}
        >
          Comparez les meilleurs professionnels du bâtiment et des services
          locaux. Qualité, rapidité et confiance !
        </p>
      </section>

      {/* -------------------- STEPS -------------------- */}
      <section className="container text-center py-5 fade-in">
        <h2
          className="fw-bold mb-5"
          style={{
            fontSize: "2.2rem",
            color: "#0f172a",
          }}
        >
          Comment ça marche ?
        </h2>

        <div
          className="d-flex justify-content-center flex-wrap gap-5"
          style={{ position: "relative" }}
        >
          {[
            "Choisir la catégorie d’artisanat",
            "Choisir un artisan",
            "Le contacter via le formulaire",
            "Recevoir une réponse sous 48 h",
          ].map((step, i) => (
            <div
              key={i}
              className="text-center position-relative"
              style={{ width: "220px" }}
            >
              <div
                className="rounded-circle d-flex align-items-center justify-content-center mb-3 shadow-sm"
                style={{
                  width: "80px",
                  height: "80px",
                  backgroundColor: "#82b864",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "1.5rem",
                  margin: "0 auto",
                }}
              >
                {i + 1}
              </div>
              <p
                style={{
                  fontSize: "1.1rem",
                  color: "#334155",
                }}
              >
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* -------------------- ARTISANS -------------------- */}
      <section
        className="text-center py-5 fade-in"
        style={{
          backgroundColor: "#ffffff",
          borderTop: "1px solid #e2e8f0",
        }}
      >
        <h2
          className="fw-bold mb-5"
          style={{
            fontSize: "2.4rem",
            color: "#0f172a",
          }}
        >
          Nos artisans du mois
        </h2>

        <div
          className="d-flex flex-wrap justify-content-center gap-5"
          style={{
            maxWidth: "1300px",
            margin: "0 auto",
          }}
        >
          {artisans.map((a) => (
            <Link
              key={a.id}
              to={`/artisan/${a.id}`}
              className="card text-decoration-none text-dark shadow-lg border-0"
              style={{
                width: "320px",
                borderRadius: "20px",
                overflow: "hidden",
                transition: "transform 0.4s ease, box-shadow 0.4s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow =
                  "0 20px 40px rgba(0, 0, 0, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(0, 0, 0, 0.08)";
              }}
            >
              <div style={{ position: "relative" }}>
                <img
                  src={a.imageUrl}
                  alt={a.name}
                  className="card-img-top"
                  style={{
                    height: "240px",
                    objectFit: "cover",
                    filter: "brightness(0.9)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    height: "60px",
                    background:
                      "linear-gradient(0deg, rgba(0,0,0,0.6) 0%, transparent 100%)",
                  }}
                />
              </div>

              <div className="card-body text-center">
                <h5
                  className="fw-bold mb-1"
                  style={{
                    fontSize: "1.3rem",
                    color: "#0f172a",
                  }}
                >
                  {a.name}
                </h5>
                <p
                  className="text-muted mb-2"
                  style={{
                    fontSize: "1.1rem",
                    color: "#475569",
                  }}
                >
                  {a.job}
                </p>
                <div
                  className="text-warning mb-2"
                  style={{
                    fontSize: "1.3rem",
                    letterSpacing: "2px",
                  }}
                >
                  {"★".repeat(Math.round(a.rating))}
                </div>
                <small
                  style={{
                    color: "#64748b",
                    fontWeight: 500,
                    fontSize: "1rem",
                  }}
                >
                  {a.city}
                </small>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
