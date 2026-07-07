# API GraphQL — Biblioteca

API desarrollada con **Node.js** y **Apollo Server** (GraphQL).

## Caso de estudio

Biblioteca con dos entidades relacionadas:

- **Libro**: título, género, editorial, año, páginas.
- **Autor**: nombre, nacionalidad, año de nacimiento.

Relación: un autor tiene muchos libros, y cada libro pertenece a un autor (navegable en ambas direcciones).

## Arquitectura

Arquitectura en capas: GraphQL (typeDefs y resolvers) → servicios → repositorios → datos.

```
src/
├── index.js                  Punto de entrada
├── server.js                 Configuración de Apollo Server
├── data/                     Fuente de datos (arreglos en memoria)
│   ├── autores.js
│   └── libros.js
├── repositories/             Acceso a datos
│   ├── autorRepository.js
│   └── libroRepository.js
├── services/                 Lógica de negocio (filtros, validaciones)
│   ├── autorService.js
│   └── libroService.js
└── graphql/
    ├── typeDefs/             Schema GraphQL modular por entidad
    │   ├── base.js
    │   ├── autor.js
    │   ├── libro.js
    │   └── index.js
    └── resolvers/            Resolvers modulares por entidad
        ├── autorResolvers.js
        ├── libroResolvers.js
        └── index.js
```

## Instalación y ejecución

```bash
npm install
npm start
```

El servidor queda disponible en `http://localhost:4000/` — al abrirlo en el navegador se carga **Apollo Sandbox**, donde se ejecutan las consultas.

## Consultas de ejemplo

### 1. Listar todos los libros (solo determinados campos)

```graphql
{
  libros {
    titulo
    genero
    anio
  }
}
```

Para **agregar o quitar atributos**, basta con añadir o eliminar campos dentro de las llaves (por ejemplo agregar `editorial` y `paginas`, o quitar `anio`).

### 2. Consultar un registro específico por id

```graphql
{
  libro(id: "5") {
    titulo
    genero
    anio
    autor {
      nombre
      nacionalidad
    }
  }
}
```

### 3. Filtrar por un valor determinado

```graphql
{
  libros(genero: "Fantasía") {
    titulo
    anio
  }
}
```

Otros filtros disponibles (se pueden combinar):

```graphql
{
  libros(editorial: "Tusquets", anio: 2002) {
    titulo
    paginas
  }
}
```

### 4. Filtrar autores por nacionalidad

```graphql
{
  autores(nacionalidad: "Reino Unido") {
    nombre
    nacimiento
  }
}
```

### 5. Relación inversa: un autor con sus libros

```graphql
{
  autor(id: "1") {
    nombre
    nacionalidad
    libros {
      titulo
      anio
    }
  }
}
```

### 6. Búsqueda por coincidencia en el título

```graphql
{
  buscarLibros(titulo: "harry") {
    titulo
    editorial
  }
}
```

### 7. Mutaciones (agregar y eliminar)

```graphql
mutation {
  agregarLibro(
    titulo: "El otoño del patriarca"
    genero: "Novela"
    editorial: "Plaza & Janés"
    anio: 1975
    paginas: 271
    autorId: "1"
  ) {
    id
    titulo
  }
}
```

```graphql
mutation {
  eliminarLibro(id: "3")
}
```
