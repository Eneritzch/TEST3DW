import { desarrolladoras } from "../data/desarrolladoras.js";

export const desarrolladoraRepository = {
  findAll() {
    return desarrolladoras;
  },

  findById(id) {
    return desarrolladoras.find((desarrolladora) => desarrolladora.id === id);
  },

  findByPais(pais) {
    return desarrolladoras.filter(
      (desarrolladora) => desarrolladora.pais.toLowerCase() === pais.toLowerCase()
    );
  }
};
