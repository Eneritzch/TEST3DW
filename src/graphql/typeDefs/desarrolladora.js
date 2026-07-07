export const desarrolladoraTypeDefs = `
  type Desarrolladora {
    id: ID!
    nombre: String!
    pais: String!
    fundacion: Int!
    videojuegos: [Videojuego!]!
  }

  extend type Query {
    desarrolladoras(pais: String): [Desarrolladora!]!
    desarrolladora(id: ID!): Desarrolladora
  }
`;
