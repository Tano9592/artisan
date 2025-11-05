// App.jsx
import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Composants
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Category from "./pages/Category";
import Artisan from "./pages/Artisan";
import Search from "./pages/Search";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      {/* ✅ Structure globale en flex pour que le footer colle bien en bas */}
      <div className="d-flex flex-column min-vh-100 app-wrapper">
        {/* HEADER */}
        <Header />

        {/* CONTENU PRINCIPAL */}
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categorie/:slug" element={<Category />} />
            <Route path="/artisan/:id" element={<Artisan />} />
            <Route path="/search" element={<Search />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* FOOTER */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
