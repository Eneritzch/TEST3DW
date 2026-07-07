import { autorRepository } from "../repositories/autorRepository.js";

export const autorService = {
  listar({ nacionalidad } = {}) {
    if (nacionalidad) {
      return autorRepository.findByNacionalidad(nacionalidad);
    }
    return autorRepository.findAll();
  },

  obtenerPorId(id) {
    return autorRepository.findById(id);
  }
};
