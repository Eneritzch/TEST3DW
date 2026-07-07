import { desarrolladoraRepository } from "../repositories/desarrolladoraRepository.js";

export const desarrolladoraService = {
  listar({ pais } = {}) {
    if (pais) {
      return desarrolladoraRepository.findByPais(pais);
    }
    return desarrolladoraRepository.findAll();
  },

  obtenerPorId(id) {
    return desarrolladoraRepository.findById(id);
  }
};
