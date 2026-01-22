import { Express, Request, Response } from "express";
import { ClientService } from "../services/client-service";
import { badRequest, ok } from "../helpers";

export class ClientController {
  public static register(app: Express) {
    const controllerName = "client";
    const service = new ClientService();

    app.post(`/${controllerName}`, async (req: Request, res: Response) => {
      try {
        const created = await service.create(req.body);
        ok(req, res, created);
      } catch (error) {
        badRequest(res, error);
      }
    });
  }
}
