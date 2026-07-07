import { autorResolvers } from "./autorResolvers.js";
import { libroResolvers } from "./libroResolvers.js";

export const resolvers = {
  Query: {
    ...autorResolvers.Query,
    ...libroResolvers.Query
  },
  Mutation: {
    ...libroResolvers.Mutation
  },
  Autor: autorResolvers.Autor,
  Libro: libroResolvers.Libro
};
