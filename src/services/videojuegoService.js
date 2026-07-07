import { videojuegoRepository } from "../repositories/videojuegoRepository.js";
import { desarrolladoraRepository } from "../repositories/desarrolladoraRepository.js";

export const videojuegoService = {
  listar({ genero, plataforma, anio } = {}) {
    let resultado = videojuegoRepository.findAll();
    if (genero) {
      resultado = resultado.filter(
        (videojuego) => videojuego.genero.toLowerCase() === genero.toLowerCase()
      );
    }
    if (plataforma) {
      resultado = resultado.filter(
        (videojuego) => videojuego.plataforma.toLowerCase() === plataforma.toLowerCase()
      );
    }
    if (anio) {
      resultado = resultado.filter((videojuego) => videojuego.anio === anio);
    }
    return resultado;
  },

  obtenerPorId(id) {
    return videojuegoRepository.findById(id);
  },

  listarPorDesarrolladora(desarrolladoraId) {
    return videojuegoRepository.findByDesarrolladoraId(desarrolladoraId);
  },

  buscarPorTitulo(titulo) {
    return videojuegoRepository.searchByTitulo(titulo);
  },

  agregar(datos) {
    const desarrolladora = desarrolladoraRepository.findById(datos.desarrolladoraId);
    if (!desarrolladora) {
      throw new Error(`No existe la desarrolladora con id ${datos.desarrolladoraId}`);
    }
    return videojuegoRepository.create(datos);
  },

  eliminar(id) {
    return videojuegoRepository.deleteById(id);
  }
};
