import { libroService } from "../../services/libroService.js";
import { autorService } from "../../services/autorService.js";

export const libroResolvers = {
  Query: {
    libros: (_, filtros) => libroService.listar(filtros),
    libro: (_, { id }) => libroService.obtenerPorId(id),
    buscarLibros: (_, { titulo }) => libroService.buscarPorTitulo(titulo)
  },

  Mutation: {
    agregarLibro: (_, datos) => libroService.agregar(datos),
    eliminarLibro: (_, { id }) => libroService.eliminar(id)
  },

  Libro: {
    autor: (libro) => autorService.obtenerPorId(libro.autorId)
  }
};
