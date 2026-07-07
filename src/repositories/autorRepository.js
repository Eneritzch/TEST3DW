import { autores } from "../data/autores.js";

export const autorRepository = {
  findAll() {
    return autores;
  },

  findById(id) {
    return autores.find((autor) => autor.id === id);
  },

  findByNacionalidad(nacionalidad) {
    return autores.filter(
      (autor) => autor.nacionalidad.toLowerCase() === nacionalidad.toLowerCase()
    );
  }
};
