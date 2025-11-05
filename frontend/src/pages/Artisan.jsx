import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function Artisan() {
  const { id } = useParams();

  const artisans = [
    {
      id: 1,
      name: "Jean Dupont",
      job: "Électricien certifié",
      city: "Lyon",
      rating: 5,
      description:
        "Spécialiste en installation et rénovation électrique, Jean propose des services fiables et rapides pour particuliers et professionnels.",
      imageUrl: "/images/electricien.jpg",
      phone: "06 23 45 67 89",
      email: "jean.dupont@artisan.fr",
    },
    {
      id: 2,
      name: "Pierre Martin",
      job: "Charpentier traditionnel",
      city: "Grenoble",
      rating: 5,
      description:
        "Expert en charpente bois depuis plus de 15 ans. Pierre allie savoir-faire artisanal et techniques modernes pour vos constructions et rénovations.",
      imageUrl: "/images/charpentier.jpg",
      phone: "06 78 12 34 56",
      email: "pierre.martin@artisan.fr",
    },
    {
      id: 3,
      name: "SARL Dubois",
      job: "Plombier chauffagiste",
      city: "Saint-Étienne",
      rating: 4,
      description:
        "Entreprise familiale spécialisée dans la plomberie, le chauffage et la salle de bain clé en main. Intervention rapide et soignée.",
      imageUrl: "/images/plombier.jpg",
      phone: "04 77 12 45 99",
      email: "contact@sarl-dubois.fr",
    },
  ];

  const artisan = artisans.find((a) => a.id === parseInt(id));

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000); // Efface le message après 4 secondes
    setForm({ name: "", email: "", message: "" });
  };

  if (!artisan) {
    return (
      <div className="text-center my-5">
        <h2>Artisan introuvable</h2>
        <Link to="/" className="btn btn-primary mt-3">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div
      className="fade-in"
      style={{
        fontFamily: "Graphik, sans-serif",
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      {/* -------------------- BANNIÈRE -------------------- */}
      <div
        style={{
          height: "380px",
          backgroundImage: `url(${artisan.imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
          }}
        />
        <div
          className="position-absolute text-white text-center w-100"
          style={{ top: "50%", transform: "translateY(-50%)" }}
        >
          <h1
            className="fw-bold"
            style={{ fontSize: "2.5rem", textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
          >
            {artisan.name}
          </h1>
          <p style={{ fontSize: "1.3rem" }}>{artisan.job}</p>
          <div className="text-warning mb-2">
            {"★".repeat(Math.round(artisan.rating))}
          </div>
        </div>
      </div>

      {/* -------------------- CONTENU -------------------- */}
      <div className="container py-5">
        <div
          className="card shadow-lg border-0 mx-auto p-4 fade-in"
          style={{
            borderRadius: "20px",
            maxWidth: "850px",
            backgroundColor: "#fff",
          }}
        >
          <div className="card-body">
            <h2 className="fw-bold mb-3 text-center">{artisan.name}</h2>
            <p
              className="text-muted text-center mb-4"
              style={{ fontSize: "1.1rem" }}
            >
              {artisan.job} — {artisan.city}
            </p>

            <p
              className="mb-4"
              style={{ lineHeight: "1.7", fontSize: "1.05rem", color: "#334155" }}
            >
              {artisan.description}
            </p>

            <hr />

            {/* -------------------- FORMULAIRE DE CONTACT -------------------- */}
            <div className="mt-4">
              <h4 className="fw-bold text-center mb-4">Contacter {artisan.name}</h4>

              {!sent ? (
                <form
                  onSubmit={handleSubmit}
                  className="mx-auto"
                  style={{ maxWidth: "600px" }}
                >
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Votre nom</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Votre email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Votre message</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="text-center">
                    <button
                      type="submit"
                      className="btn btn-primary px-5 py-2"
                      style={{ borderRadius: "10px" }}
                    >
                      Envoyer
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center text-success mt-4">
                  ✅ Message envoyé avec succès ! L’artisan vous contactera bientôt.
                </div>
              )}

              <div className="text-center mt-5">
                <Link to="/" className="btn btn-outline-secondary px-4">
                  ← Retour à l'accueil
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
