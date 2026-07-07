import { iniciarServidor } from "./server.js";

const PUERTO = Number(process.env.PORT) || 4000;

const { url } = await iniciarServidor(PUERTO);

console.log(`Servidor GraphQL listo en: ${url}`);
