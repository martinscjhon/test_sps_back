import { DatabaseConfig } from "@/config";
import { User } from "@/domain/entity/User";
import { Repository } from "typeorm";

export class UserQueryRepository {
  private readonly repository: Repository<User>;

  constructor() {
    this.repository = DatabaseConfig.AppDataSource.getRepository(User);
  }

  async getAll(): Promise<any[]> {
    const users = await this.repository.find();
    return users;
  }

  async getByEmail(email: string): Promise<boolean> {
    const users = await this.repository.findOneBy({ Email: email });
    return !!users;
  }
}
