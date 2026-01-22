import { Express, Request, Response } from "express";
import { badRequest, ok } from "../helpers";
import { UserService } from "../services/users-service";
import { middlewareAuthenticate } from "@/infrastructure/midlleware/authenticate";

export class UserController {
  public static register(app: Express) {
    const controllerName = "user";
    const service = new UserService();

    app.post(
      `/${controllerName}`,
      middlewareAuthenticate,
      async (req: Request, res: Response) => {
        try {
          const created = await service.create(req.body);
          ok(req, res, created);
        } catch (error) {
          badRequest(res, error);
        }
      },
    );

    app.put(
      `/${controllerName}/:uuid`,
      middlewareAuthenticate,
      async (req: Request<{ uuid: string }>, res: Response) => {
        try {
          const payload = {
            name: req.body.name,
            email: req.body.email,
            uuid: req.params.uuid,
          };
          const created = await service.update(payload);
          ok(req, res, created);
        } catch (error) {
          badRequest(res, error);
        }
      },
    );

    app.delete(
      `/${controllerName}/:uuid`,
      middlewareAuthenticate,
      async (req: Request<{ uuid: string }>, res: Response) => {
        try {
          const { uuid } = req.params;
          const created = await service.delete(uuid);
          ok(req, res, created);
        } catch (error) {
          badRequest(res, error);
        }
      },
    );

    app.get(
      `/${controllerName}`,
      middlewareAuthenticate,
      async (req: Request, res: Response) => {
        try {
          const created = await service.getAll();
          ok(req, res, created);
        } catch (error) {
          badRequest(res, error);
        }
      },
    );
  }
}
