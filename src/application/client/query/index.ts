import { DatabaseConfig } from "@/config";
import { Client } from "@/domain/entity/Client";
import { Repository } from "typeorm";

export class ClientQueryRepository {
  private readonly repository: Repository<Client>;

  constructor() {
    this.repository = DatabaseConfig.AppDataSource.getRepository(Client);
  }

  async getByEmail(email: string): Promise<boolean> {
    const client = await this.repository.findOneBy({ Email: email });
    return !!client;
  }
}
