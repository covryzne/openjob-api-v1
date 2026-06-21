import express from "express";
import errorMiddleware from "../middlewares/error.js";

const createServer = (routes) => {
  const app = express();

  app.use(express.json());

  // routes akan di-inject dari luar
  routes.forEach((route) => app.use(route.path, route.router));

  // error handler selalu paling bawah
  app.use(errorMiddleware);

  return app;
};

export default createServer;
