-- Schema electronics, Etapa 10
-- Rulează automat la prima pornire a containerului de MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml)

-- Fără această linie, diacriticele se pot salva greșit
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS electronics
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE electronics;

DROP TABLE IF EXISTS produse;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume        VARCHAR(100) NOT NULL,
  email       VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id   INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE produse (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id      INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  numeProdus        VARCHAR(100) NOT NULL,
  statusInStoc         BOOLEAN      NOT NULL DEFAULT TRUE,
  statusCerere   ENUM('mica', 'medie', 'mare') NOT NULL DEFAULT 'medie',
  created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_produse_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_produse_categorii
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,

  INDEX idx_produse_user (user_id)
);

-- Date inițiale
INSERT INTO categorii (nume) VALUES ('Electrocasnice'), ('Electronice'), ('Altele');

-- Etapa 10: utilizator demo; autentificarea vine în Etapa 11 (parola nu este folosită încă)
INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Utilizator Demo', 'demo@electronics.local', 'not-set-until-s11');

INSERT INTO produse (user_id, categorie_id, numeProdus, statusInStoc, statusCerere) VALUES
  (1, 1,    'Aspirator robot', FALSE, 'mare'),
  (1, 1,    'Masina de spalat',    TRUE,  'medie'),
  (1, 2,    'Mixer',       FALSE, 'mica'),
  (1, NULL, 'Produs fara categorie',  FALSE, 'medie');