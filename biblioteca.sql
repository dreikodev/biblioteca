CREATE TABLE usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  correo TEXT NOT NULL,
  password TEXT NOT NULL
);

CREATE TABLE libros (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  autor TEXT NOT NULL,
  genero TEXT NOT NULL,
  estado TEXT NOT NULL
);

INSERT INTO usuarios (nombre, correo, password) VALUES
('Carlos','carlos@gmail.com','1234'),
('Rodrigo','rodrigo@gmail.com','abcd'),
('Fernando','fernando@gmail.com','5678');

INSERT INTO libros (titulo, autor, genero, estado) VALUES
('Ultimate Spiderman', 'Brian Michael Bendis', 'Acción', 'Disponible', 1),
('La piedra filosofal', 'J.K. Rowling', 'Fantasia', 'Prestado', 2),
('El prisionero de Azkaban', 'J.K. Rowling', 'Fantasia', 'Reservado', 3),
('Death Note', 'Ohba', 'Misterio', 'Disponible', 1),
('Tokyo Ghoul', 'Sui Ishida', 'Terror', 'Prestado', 3),
('Naruto Shippuden', 'Kishimoto', 'Aventura', 'Reservado', 2);