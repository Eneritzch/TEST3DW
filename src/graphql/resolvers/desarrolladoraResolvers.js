import { desarrolladoraService } from "../../services/desarrolladoraService.js";
import { videojuegoService } from "../../services/videojuegoService.js";

export const desarrolladoraResolvers = {
  Query: {
    desarrolladoras: (_, { pais }) => desarrolladoraService.listar({ pais }),
    desarrolladora: (_, { id }) => desarrolladoraService.obtenerPorId(id)
  },

  Desarrolladora: {
    videojuegos: (desarrolladora) =>
      videojuegoService.listarPorDesarrolladora(desarrolladora.id)
  }
};
