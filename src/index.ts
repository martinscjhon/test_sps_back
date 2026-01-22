import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import { ConfigEnviroment, DatabaseConfig } from "./config";
import { LoginController } from "./presentation/controllers/login-controller";
import cors from "cors";
import { ClientQueryRepository } from "./application/client/query";
import { ClientService } from "./presentation/services/client-service";
import { UserController } from "./presentation/controllers/user-controller";

const app = express();

(async () => {
  dotenv.config({ path: `${__dirname}/../.env.${process.env.NODE_ENV}` });
  app.use(bodyParser.json());
  app.use(cors());

  await ConfigEnviroment.register();
  await DatabaseConfig.initialize();

  // Controllers
  LoginController.register(app);
  UserController.register(app);

  // // Client padrão

  const existAdmin = await new ClientQueryRepository().getByEmail(
    "admin@spsgroup.com.br",
  );
  if (!existAdmin) {
    new ClientService().create({
      name: "Admin",
      email: "admin@spsgroup.com.br",
      password: "1234",
    });
  }

  app.get("/health", (_, response) => {
    response.send("API ONLINE!");
  });

  app.listen(ConfigEnviroment.APP_PORT, () => {
    console.log(`Rodando na porta ${ConfigEnviroment.APP_PORT}`);
  });
})();
