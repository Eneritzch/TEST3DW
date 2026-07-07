import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./graphql/typeDefs/index.js";
import { resolvers } from "./graphql/resolvers/index.js";

export const iniciarServidor = (puerto) => {
  const servidor = new ApolloServer({ typeDefs, resolvers });
  return startStandaloneServer(servidor, { listen: { port: puerto } });
};
