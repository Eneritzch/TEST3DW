export const videojuegoTypeDefs = `
  type Videojuego {
    id: ID!
    titulo: String!
    genero: String!
    plataforma: String!
    anio: Int!
    precio: Float!
    desarrolladora: Desarrolladora!
  }

  extend type Query {
    videojuegos(genero: String, plataforma: String, anio: Int): [Videojuego!]!
    videojuego(id: ID!): Videojuego
    buscarVideojuegos(titulo: String!): [Videojuego!]!
  }

  extend type Mutation {
    agregarVideojuego(
      titulo: String!
      genero: String!
      plataforma: String!
      anio: Int!
      precio: Float!
      desarrolladoraId: ID!
    ): Videojuego!

    eliminarVideojuego(id: ID!): Boolean!
  }
`;
