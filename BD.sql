CREATE DATABASE IF NOT EXISTS jogos CHARACTER SET utf8mb4;
USE jogos;

CREATE TABLE usuarios (
  `id` int(11) AUTO_INCREMENT PRIMARY KEY,
  `nome` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL UNIQUE KEY,
  `senha` varchar(255) NOT NULL
);

CREATE TABLE categorias  (
  `id` int(11) AUTO_INCREMENT PRIMARY KEY,
  `nome` varchar(100) NOT NULL
);

CREATE TABLE jogos (
  `id` int(11) AUTO_INCREMENT PRIMARY KEY,
  `titulo` varchar(150) NOT NULL,
  `descricao` text DEFAULT NULL,
  `thumbnail` varchar(500) DEFAULT NULL,
  `game_url` varchar(500) DEFAULT NULL,
  `plataforma` varchar(100) DEFAULT NULL,
  `desenvolvedora` varchar(150) DEFAULT NULL,
  `publicadora` varchar(150) DEFAULT NULL,
  `data_lancamento` date DEFAULT NULL,
  `id_usuario` INT DEFAULT NULL,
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

INSERT INTO `jogos` (`id`, `titulo`, `descricao`, `thumbnail`, `game_url`, `plataforma`, `desenvolvedora`, `publicadora`, `data_lancamento`) VALUES
(1, 'Counter-Strike 2', 'Jogo competitivo de tiro em primeira pessoa.', 'https://placehold.co/300x200', 'https://store.steampowered.com/app/730/', 'PC (Windows)', 'Valve', 'Valve', '2023-09-27'),
(2, 'Minecraft', 'Jogo de construção e exploração em mundo aberto.', 'https://placehold.co/300x200', 'https://www.minecraft.net/', 'PC (Windows)', 'Mojang Studios', 'Mojang Studios', '2011-11-18'),
(3, 'Fortnite', 'Jogo online de batalha e sobrevivência.', 'https://placehold.co/300x200', 'https://www.fortnite.com/', 'PC (Windows)', 'Epic Games', 'Epic Games', '2017-07-25'),
(4, 'League of Legends', 'Jogo competitivo de estratégia em equipes.', 'https://placehold.co/300x200', 'https://www.leagueoflegends.com/', 'PC (Windows)', 'Riot Games', 'Riot Games', '2009-10-27'),
(5, 'Terraria', 'Jogo de aventura, exploração e construção.', 'https://placehold.co/300x200', 'https://terraria.org/', 'PC (Windows)', 'Re-Logic', 'Re-Logic', '2011-05-16');

INSERT INTO `jogos_categorias` (`id_jogo`, `id_categoria`) VALUES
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
