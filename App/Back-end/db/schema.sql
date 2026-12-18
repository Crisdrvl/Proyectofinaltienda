-- Ejecutar conectado a la base de datos "TiendaVirtual"
-- (crea primero la base con: CREATE DATABASE "TiendaVirtual";)

CREATE TABLE IF NOT EXISTS categorias (
    id_categoria SERIAL PRIMARY KEY,
    nombre       VARCHAR(100) NOT NULL,
    descripcion  TEXT,
    activo       BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS productos (
    id_producto  SERIAL PRIMARY KEY,
    nombre       VARCHAR(150) NOT NULL,
    descripcion  TEXT,
    precio       NUMERIC(12, 2) NOT NULL,
    stock        INTEGER NOT NULL DEFAULT 0,
    id_categoria INTEGER REFERENCES categorias(id_categoria),
    activo       BOOLEAN NOT NULL DEFAULT TRUE
);
