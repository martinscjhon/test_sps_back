import { DatabaseConfig } from "@/config";
import { User } from "@/domain/entity/User";
import { ICreateUser } from "@/infrastructure/interfaces/ICreateUser";
import { randomUUID } from "crypto";
import { Repository } from "typeorm";

export class UserCommandRepository {
  private readonly repository: Repository<User>;

  constructor() {
    this.repository = DatabaseConfig.AppDataSource.getRepository(User);
  }

  async create(payload: ICreateUser): Promise<boolean> {
    const { email, name } = payload;

    const user = new User();
    user.Uuid = randomUUID();
    user.Email = email;
    user.Name = name;
    await this.repository.save(user);

    return true;
  }

  async delete(uuid: string): Promise<boolean> {
    const user = await this.repository.findOneBy({ Uuid: uuid });
    if (!user) return false;

    await this.repository.remove(user);
    return true;
  }

  async update(payload: {
    name: string;
    email: string;
    uuid: string;
  }): Promise<boolean> {
    const user = await this.repository.findOneBy({ Uuid: payload.uuid });
    if (!user) return false;

    user.Name = payload.name;
    user.Email = payload.email;
    await this.repository.save(user);
    return true;
  }
}
