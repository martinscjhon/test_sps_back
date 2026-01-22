import { ICreateClient } from "@/infrastructure/interfaces/ICreateClient";
import { Crypt } from "@/infrastructure/authentication/crypto";
import { ClientCommandRepository } from "@/application/client/command";
import { ClientQueryRepository } from "@/application/client/query";

// Salva senha com criptografia

export class ClientService {
  async create(payload: ICreateClient): Promise<boolean> {
    try {
      payload.password = await Crypt.hash(payload.password);
      const client = await new ClientCommandRepository().create(payload);

      return !!client;
    } catch (error) {
      throw error;
    }
  }

  async getByEmail(email: string): Promise<boolean> {
    try {
      const client = await new ClientQueryRepository().getByEmail(email);
      return !!client;
    } catch (error) {
      throw error;
    }
  }
}
