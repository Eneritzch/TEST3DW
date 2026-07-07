export const autorTypeDefs = `
  type Autor {
    id: ID!
    nombre: String!
    nacionalidad: String!
    nacimiento: Int!
    libros: [Libro!]!
  }

  extend type Query {
    autores(nacionalidad: String): [Autor!]!
    autor(id: ID!): Autor
  }
`;
