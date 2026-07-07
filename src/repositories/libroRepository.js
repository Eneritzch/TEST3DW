import { libros } from "../data/libros.js";

const siguienteId = () => {
  const maximo = libros.reduce(
    (acumulado, libro) => Math.max(acumulado, Number(libro.id)),
    0
  );
  return String(maximo + 1);
};

export const libroRepository = {
  findAll() {
    return libros;
  },

  findById(id) {
    return libros.find((libro) => libro.id === id);
  },

  findByAutorId(autorId) {
    return libros.filter((libro) => libro.autorId === autorId);
  },

  searchByTitulo(titulo) {
    return libros.filter((libro) =>
      libro.titulo.toLowerCase().includes(titulo.toLowerCase())
    );
  },

  create(datos) {
    const nuevo = { id: siguienteId(), ...datos };
    libros.push(nuevo);
    return nuevo;
  },

  deleteById(id) {
    const indice = libros.findIndex((libro) => libro.id === id);
    if (indice === -1) {
      return false;
    }
    libros.splice(indice, 1);
    return true;
  }
};
