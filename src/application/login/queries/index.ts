import { DatabaseConfig } from "@/config";
import { Client } from "@/domain/entity/Client";
import { Repository } from "typeorm";

export class LoginQueryRepository {
  private readonly repository: Repository<Client>;

  constructor() {
    this.repository = DatabaseConfig.AppDataSource.getRepository(Client);
  }

  async execute(email: string): Promise<any> {
    const sql = `select * from client u where u.Email = "${email}"`;

    return this.repository.query(sql);
  }

  async update(password: string, email: string): Promise<any> {
    const sql = `update client u set u.Password = "${password}" where u.Email = "${email}"`;

    return this.repository.query(sql);
  }
}
