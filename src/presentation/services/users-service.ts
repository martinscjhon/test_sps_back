// Salva senha com senha criptografada

import { UserCommandRepository } from "@/application/users/command";
import { UserQueryRepository } from "@/application/users/query";
import { ICreateUser } from "@/infrastructure/interfaces/ICreateUser";
import { Validation } from "@/infrastructure/validations";

export class UserService {
  async create(payload: ICreateUser): Promise<boolean> {
    try {
      Validation.payload(payload, ["email", "name"]);

      const { email, name } = payload;

      const existUserByEmail = await new UserQueryRepository().getByEmail(
        email,
      );

      if (existUserByEmail) {
        throw new Error("Usuário já cadastrado com esse e-mail");
      }

      const user = await new UserCommandRepository().create({
        email,
        name,
      });

      return !!user;
    } catch (error) {
      throw error;
    }
  }

  async delete(uuid: string): Promise<boolean> {
    try {
      const execute = await new UserCommandRepository().delete(uuid);
      return !!execute;
    } catch (error) {
      throw error;
    }
  }

  async getAll(): Promise<any[]> {
    try {
      const execute = await new UserQueryRepository().getAll();
      return execute;
    } catch (error) {
      throw error;
    }
  }

  async update(payload: {
    email: string;
    name: string;
    uuid: string;
  }): Promise<boolean> {
    try {
      Validation.payload(payload, ["email", "email", "uuid"]);

      const { email, name, uuid } = payload;

      const user = await new UserCommandRepository().update({
        email,
        name,
        uuid,
      });

      return !!user;
    } catch (error) {
      throw error;
    }
  }
}
