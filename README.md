# API GraphQL — Tienda de Videojuegos

API desarrollada con **Node.js** y **Apollo Server** (GraphQL).

## Caso de estudio

Tienda de videojuegos con dos entidades relacionadas:

- **Videojuego**: título, género, plataforma, año, precio.
- **Desarrolladora**: nombre, país, año de fundación.

Relación: una desarrolladora tiene muchos videojuegos, y cada videojuego pertenece a una desarrolladora (navegable en ambas direcciones).

## Arquitectura

Arquitectura en capas: GraphQL (typeDefs y resolvers) → servicios → repositorios → datos.

```
src/
├── index.js                  Punto de entrada
├── server.js                 Configuración de Apollo Server
├── data/                     Fuente de datos (arreglos en memoria)
│   ├── desarrolladoras.js
│   └── videojuegos.js
├── repositories/             Acceso a datos
│   ├── desarrolladoraRepository.js
│   └── videojuegoRepository.js
├── services/                 Lógica de negocio (filtros, validaciones)
│   ├── desarrolladoraService.js
│   └── videojuegoService.js
└── graphql/
    ├── typeDefs/             Schema GraphQL modular por entidad
    │   ├── base.js
    │   ├── desarrolladora.js
    │   ├── videojuego.js
    │   └── index.js
    └── resolvers/            Resolvers modulares por entidad
        ├── desarrolladoraResolvers.js
        ├── videojuegoResolvers.js
        └── index.js
```

## Instalación y ejecución

```bash
npm install
npm start
```

El servidor queda disponible en `http://localhost:4000/` — al abrirlo en el navegador se carga **Apollo Sandbox**, donde se ejecutan las consultas.

## Consultas de ejemplo

### 1. Listar todos los videojuegos (solo determinados campos)

```graphql
{
  videojuegos {
    titulo
    genero
    precio
  }
}
```

Para **agregar o quitar atributos**, basta con añadir o eliminar campos dentro de las llaves (por ejemplo agregar `anio` y `plataforma`, o quitar `precio`).

### 2. Consultar un registro específico por id

```graphql
{
  videojuego(id: "5") {
    titulo
    genero
    anio
    desarrolladora {
      nombre
      pais
    }
  }
}
```

### 3. Filtrar por un valor determinado

```graphql
{
  videojuegos(genero: "RPG") {
    titulo
    anio
  }
}
```

Otros filtros disponibles (se pueden combinar):

```graphql
{
  videojuegos(plataforma: "PC", anio: 2018) {
    titulo
    precio
  }
}
```

### 4. Filtrar desarrolladoras por país

```graphql
{
  desarrolladoras(pais: "Japón") {
    nombre
    fundacion
  }
}
```

### 5. Relación inversa: una desarrolladora con sus videojuegos

```graphql
{
  desarrolladora(id: "2") {
    nombre
    pais
    videojuegos {
      titulo
      anio
    }
  }
}
```

### 6. Búsqueda por coincidencia en el título

```graphql
{
  buscarVideojuegos(titulo: "mario") {
    titulo
    plataforma
  }
}
```

### 7. Mutaciones (agregar y eliminar)

```graphql
mutation {
  agregarVideojuego(
    titulo: "Mario Kart 8 Deluxe"
    genero: "Carreras"
    plataforma: "Nintendo Switch"
    anio: 2017
    precio: 59.99
    desarrolladoraId: "1"
  ) {
    id
    titulo
  }
}
```

```graphql
mutation {
  eliminarVideojuego(id: "3")
}
```
