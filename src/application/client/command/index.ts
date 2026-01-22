import { DatabaseConfig } from "@/config";
import { Client } from "@/domain/entity/Client";
import { ICreateClient } from "@/infrastructure/interfaces/ICreateClient";
import { randomUUID } from "crypto";
import { Repository } from "typeorm";

export class ClientCommandRepository {
  private readonly repository: Repository<Client>;

  constructor() {
    this.repository = DatabaseConfig.AppDataSource.getRepository(Client);
  }

  async create(payload: ICreateClient): Promise<boolean> {
    const { email, name, password } = payload;

    const client = new Client();
    client.Uuid = randomUUID();
    client.Email = email;
    client.Name = name;
    client.Password = password;
    await this.repository.save(client);

    return true;
  }
}
