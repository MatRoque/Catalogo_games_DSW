DROP DATABASE IF EXISTS jogos;
CREATE DATABASE IF NOT EXISTS jogos CHARACTER SET utf8mb4;
USE jogos;

CREATE TABLE usuarios (
  id int(11) AUTO_INCREMENT PRIMARY KEY,
  nome varchar(100) NOT NULL,
  email varchar(150) NOT NULL UNIQUE KEY,
  senha varchar(255) NOT NULL
);

CREATE TABLE categorias  (
  id int(11) AUTO_INCREMENT PRIMARY KEY,
  nome varchar(100) NOT NULL
);

CREATE TABLE jogos (
  id int(11) AUTO_INCREMENT PRIMARY KEY,
  titulo varchar(150) NOT NULL,
  descricao text DEFAULT NULL,
  thumbnail varchar(500) DEFAULT NULL,
  game_url varchar(500) DEFAULT NULL,
  plataforma varchar(100) DEFAULT NULL,
  desenvolvedora varchar(150) DEFAULT NULL,
  publicadora varchar(150) DEFAULT NULL,
  data_lancamento date DEFAULT NULL,
  id_usuario INT DEFAULT NULL,
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id) ON DELETE SET NULL
);

CREATE TABLE jogos_categorias (
    id_jogo INT,
    id_categoria INT,
    PRIMARY KEY (id_jogo, id_categoria),
    FOREIGN KEY (id_jogo) REFERENCES jogos(id)
        ON DELETE CASCADE,
    FOREIGN KEY (id_categoria) REFERENCES categorias(id)
        ON DELETE CASCADE
);

INSERT INTO categorias (nome)
VALUES
('Ação'),
('Aventura'),
('Estratégia'),
('Sobrevivência'),
('Battle Royale'),
('Sandbox');

INSERT INTO jogos (id, titulo, descricao, thumbnail, game_url, plataforma, desenvolvedora, publicadora, data_lancamento) VALUES
(1, 'GTA VI', 'Jogo sandbox e exploração em mundo aberto', 'https://imgs.search.brave.com/Ef3AoLRhL3IhM8rk5D4--LX4pSktCT5Z0HU55ffZ5QI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z3RhYmFzZS5jb20v/aW1hZ2VzL2pjaC1v/cHRpbWl6ZS9uZy9p/bWFnZXNfZ3RhLTZf/c2VjdGlvbnNfZ3Rh/LTYtYmFubmVyLW9m/ZmljaWFsLmF2aWY', 'https://store.steampowered.com/app/730/', 'Playstation e Xbox', 'Rockstar Games', 'Take Two', '2026-11-19'),
(2, 'Minecraft', 'Jogo de construção e exploração em mundo aberto.', 'https://imgs.search.brave.com/arAxJxV8Xy2mrSQfzQyTUA9jsawBrXfJ7flYUaBfE2U/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZS5hcGkucGxheXN0/YXRpb24uY29tL3Z1/bGNhbi9hcC9ybmQv/MjAyNjAzLzMxMjIv/YTRkZWZiNzMwMzMz/Y2M3OGMyOGYyN2Y0/N2I3ZDY1NGY4MzUz/YmU1MGIwZGM4MDUw/LmpwZw', 'https://www.minecraft.net/', 'PC (Windows)', 'Mojang Studios', 'Mojang Studios', '2011-11-18'),
(3, 'Fortnite', 'Jogo online de batalha e sobrevivência.', 'https://imgs.search.brave.com/QW1zU85k3gg2_fD1THeCM2X1ef4qCzt6Y3Uig09kiP4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMubmludGVuZG8u/Y29tL2ltYWdlL3Vw/bG9hZC9mX2F1dG8v/cV9hdXRvL2Rwcl8y/LjAvc3RvcmUvc29m/dHdhcmUvc3dpdGNo/LzcwMDEwMDAwMDEw/MTkyLzZhZTgzN2E0/NzJhNGYxZGRjNWVh/NzAzMDdkYWJlM2M1/MWExY2Q2NDliNTA1/YTAwZGUxNWQzYWU3/NDRjZDgyOGQ', 'https://www.fortnite.com/', 'PC (Windows)', 'Epic Games', 'Epic Games', '2017-07-25'),
(4, 'League of Legends', 'Jogo competitivo de estratégia em equipes.', 'https://imgs.search.brave.com/8E-9m4_nBJI_p7zNId4UTCwLBYAvb9zMgBtHEYUBYXU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC82LzAv/OC83MTEtMjU2MHgx/NjAwLWRlc2t0b3At/aGQtbGVhZ3VlLW9m/LWxlZ2VuZHMtd2Fs/bHBhcGVyLWltYWdl/LmpwZw', 'https://www.leagueoflegends.com/', 'PC (Windows)', 'Riot Games', 'Riot Games', '2009-10-27'),
(5, 'Terraria', 'Jogo de aventura, exploração e construção.', 'https://imgs.search.brave.com/csctEFOtLmLn6krjRG8EBVXpU_t-VIGjp9Kw--qcaoU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly81MDVn/YW1lcy5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjEvMDIv/dGVycmFyaWFfMjU2/MHgxMDAwLnBuZw', 'https://terraria.org/', 'PC (Windows)', 'Re-Logic', 'Re-Logic', '2011-05-16');

INSERT INTO jogos_categorias (id_jogo, id_categoria) VALUES
(1, 1),
(1, 3),
(2, 2),
(2, 6),
(3, 1),
(3, 5),
(4, 1),
(4, 3),
(5, 2),
(5, 4),
(5, 6);