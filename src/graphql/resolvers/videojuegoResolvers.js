import { videojuegoService } from "../../services/videojuegoService.js";
import { desarrolladoraService } from "../../services/desarrolladoraService.js";

export const videojuegoResolvers = {
  Query: {
    videojuegos: (_, filtros) => videojuegoService.listar(filtros),
    videojuego: (_, { id }) => videojuegoService.obtenerPorId(id),
    buscarVideojuegos: (_, { titulo }) => videojuegoService.buscarPorTitulo(titulo)
  },

  Mutation: {
    agregarVideojuego: (_, datos) => videojuegoService.agregar(datos),
    eliminarVideojuego: (_, { id }) => videojuegoService.eliminar(id)
  },

  Videojuego: {
    desarrolladora: (videojuego) =>
      desarrolladoraService.obtenerPorId(videojuego.desarrolladoraId)
  }
};
