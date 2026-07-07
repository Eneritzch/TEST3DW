import { autorService } from "../../services/autorService.js";
import { libroService } from "../../services/libroService.js";

export const autorResolvers = {
  Query: {
    autores: (_, { nacionalidad }) => autorService.listar({ nacionalidad }),
    autor: (_, { id }) => autorService.obtenerPorId(id)
  },

  Autor: {
    libros: (autor) => libroService.listarPorAutor(autor.id)
  }
};
