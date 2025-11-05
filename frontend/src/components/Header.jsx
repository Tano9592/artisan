import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Header() {
  const [cats, setCats] = useState([]);
  const [q, setQ] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = useNavigate();

  // Charger les catégories
  useEffect(() => {
    fetch("http://localhost:4000/api/categories")
      .then((r) => r.json())
      .then(setCats)
      .catch(() => {});
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    if (q.trim()) nav(`/search?q=${encodeURIComponent(q)}`);
    setMenuOpen(false);
  };

  return (
    <header className="header shadow-sm">
      <div className="container d-flex align-items-center justify-content-between">
        {/* --- Logo --- */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img
            src="/images/Logo.png"
            alt="Logo"
            className="logo"
          />
        </Link>

        {/* --- Burger --- */}
        <button
          className={`menu-btn ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* --- Menu principal --- */}
        <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
          {cats.map((c) => (
            <NavLink
              key={c.id}
              to={`/categorie/${c.slug}`}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {c.name}
            </NavLink>
          ))}

          <form className="search-bar" onSubmit={onSearch}>
            <input
              type="text"
              placeholder="Rechercher un artisan..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button type="submit">🔍</button>
          </form>
        </nav>
      </div>
    </header>
  );
}
