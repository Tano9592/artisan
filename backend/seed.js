await Artisan.bulkCreate([
  {
    name: "Jean Dupont",
    job: "Électricien",
    city: "Lyon",
    rating: 5,
    imageUrl: "/images/electricien.jpg", // ✅ Chemin correct
  },
  {
    name: "Pierre Martin",
    job: "Charpentier",
    city: "Grenoble",
    rating: 5,
    imageUrl: "/images/charpentier.jpg", // ✅
  },
  {
    name: "SARL Dubois",
    job: "Plombier",
    city: "Saint-Étienne",
    rating: 4,
    imageUrl: "/images/plombier.jpg", // ✅
  },
]);
