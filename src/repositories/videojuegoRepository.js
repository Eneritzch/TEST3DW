import { videojuegos } from "../data/videojuegos.js";

const siguienteId = () => {
  const maximo = videojuegos.reduce(
    (acumulado, videojuego) => Math.max(acumulado, Number(videojuego.id)),
    0
  );
  return String(maximo + 1);
};

export const videojuegoRepository = {
  findAll() {
    return videojuegos;
  },

  findById(id) {
    return videojuegos.find((videojuego) => videojuego.id === id);
  },

  findByDesarrolladoraId(desarrolladoraId) {
    return videojuegos.filter(
      (videojuego) => videojuego.desarrolladoraId === desarrolladoraId
    );
  },

  searchByTitulo(titulo) {
    return videojuegos.filter((videojuego) =>
      videojuego.titulo.toLowerCase().includes(titulo.toLowerCase())
    );
  },

  create(datos) {
    const nuevo = { id: siguienteId(), ...datos };
    videojuegos.push(nuevo);
    return nuevo;
  },

  deleteById(id) {
    const indice = videojuegos.findIndex((videojuego) => videojuego.id === id);
    if (indice === -1) {
      return false;
    }
    videojuegos.splice(indice, 1);
    return true;
  }
};
