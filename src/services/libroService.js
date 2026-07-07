import { libroRepository } from "../repositories/libroRepository.js";
import { autorRepository } from "../repositories/autorRepository.js";

export const libroService = {
  listar({ genero, editorial, anio } = {}) {
    let resultado = libroRepository.findAll();
    if (genero) {
      resultado = resultado.filter(
        (libro) => libro.genero.toLowerCase() === genero.toLowerCase()
      );
    }
    if (editorial) {
      resultado = resultado.filter(
        (libro) => libro.editorial.toLowerCase() === editorial.toLowerCase()
      );
    }
    if (anio) {
      resultado = resultado.filter((libro) => libro.anio === anio);
    }
    return resultado;
  },

  obtenerPorId(id) {
    return libroRepository.findById(id);
  },

  listarPorAutor(autorId) {
    return libroRepository.findByAutorId(autorId);
  },

  buscarPorTitulo(titulo) {
    return libroRepository.searchByTitulo(titulo);
  },

  agregar(datos) {
    const autor = autorRepository.findById(datos.autorId);
    if (!autor) {
      throw new Error(`No existe el autor con id ${datos.autorId}`);
    }
    return libroRepository.create(datos);
  },

  eliminar(id) {
    return libroRepository.deleteById(id);
  }
};
