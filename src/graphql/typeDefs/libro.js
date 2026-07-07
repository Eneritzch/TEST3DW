export const libroTypeDefs = `
  type Libro {
    id: ID!
    titulo: String!
    genero: String!
    editorial: String!
    anio: Int!
    paginas: Int!
    autor: Autor!
  }

  extend type Query {
    libros(genero: String, editorial: String, anio: Int): [Libro!]!
    libro(id: ID!): Libro
    buscarLibros(titulo: String!): [Libro!]!
  }

  extend type Mutation {
    agregarLibro(
      titulo: String!
      genero: String!
      editorial: String!
      anio: Int!
      paginas: Int!
      autorId: ID!
    ): Libro!

    eliminarLibro(id: ID!): Boolean!
  }
`;
