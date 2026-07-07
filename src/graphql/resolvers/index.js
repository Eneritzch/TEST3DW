import { desarrolladoraResolvers } from "./desarrolladoraResolvers.js";
import { videojuegoResolvers } from "./videojuegoResolvers.js";

export const resolvers = {
  Query: {
    ...desarrolladoraResolvers.Query,
    ...videojuegoResolvers.Query
  },
  Mutation: {
    ...videojuegoResolvers.Mutation
  },
  Desarrolladora: desarrolladoraResolvers.Desarrolladora,
  Videojuego: videojuegoResolvers.Videojuego
};
