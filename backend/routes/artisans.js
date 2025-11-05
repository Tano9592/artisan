const express = require("express");
const router = express.Router();
const { Artisan, Category } = require("../models");
const { Op } = require("sequelize");

// 🔎 GET /api/artisans?q=jean&category=bâtiment
router.get("/", async (req, res) => {
  try {
    const { category, q } = req.query;
    const where = {};

    // Filtrage par catégorie (slug)
    if (category) {
      const cat = await Category.findOne({ where: { slug: category } });
      if (cat) where.CategoryId = cat.id;
    }

    // Recherche par mot-clé (nom, métier, ville)
    if (q) {
      const search = q.trim().toLowerCase();
      where[Op.or] = [
        // Sequelize.fn permet d'ignorer la casse (LOWER)
        { name: { [Op.like]: `%${search}%` } },
        { job: { [Op.like]: `%${search}%` } },
        { city: { [Op.like]: `%${search}%` } },
      ];
    }

    // Requête principale
    const artisans = await Artisan.findAll({
      where,
      include: [
        {
          model: Category,
          attributes: ["id", "name", "slug"],
        },
      ],
      order: [["name", "ASC"]],
    });

    // Si aucun artisan trouvé
    if (!artisans || artisans.length === 0) {
      return res.status(200).json([]);
    }

    res.status(200).json(artisans);
  } catch (err) {
    console.error("Erreur GET /api/artisans :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// 🔎 GET /api/artisans/:id
router.get("/:id", async (req, res) => {
  try {
    const artisan = await Artisan.findByPk(req.params.id, {
      include: [
        {
          model: Category,
          attributes: ["id", "name", "slug"],
        },
      ],
    });

    if (!artisan) {
      return res.status(404).json({ error: "Artisan non trouvé" });
    }

    res.status(200).json(artisan);
  } catch (err) {
    console.error("Erreur GET /api/artisans/:id :", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;
