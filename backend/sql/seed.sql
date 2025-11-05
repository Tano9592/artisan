
USE artisans_db;

INSERT INTO categories (name, slug) VALUES
('Bâtiment', 'batiment'),
('Services', 'services'),
('Fabrication', 'fabrication');

INSERT INTO artisans (name, job, rating, city, email, phone, about, imageUrl, category_id) VALUES
('Jean Dupont', 'Électricien', 5.0, 'Lyon', 'dupont@example.com', '06 12 34 56 78', 'Spécialisé dans les installations électriques résidentielles et commerciales.', '/images/jean.jpg', 1),
('SARL Dubois', 'Plombier', 4.8, 'Saint-Étienne', 'dubois@example.com', '06 11 22 33 44', 'Entreprise familiale experte en plomberie et chauffage depuis 1998.', '/images/dubois.jpg', 1),
('Pierre Martin', 'Charpentier', 4.7, 'Grenoble', 'martin@example.com', '06 55 66 77 88', 'Charpentier passionné, spécialisé dans la rénovation et les structures bois.', '/images/martin.jpg', 3);
