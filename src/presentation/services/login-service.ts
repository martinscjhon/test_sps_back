import { JwtAuthentication } from "@/infrastructure/authentication/jwt-authentication";
import { Crypt } from "@/infrastructure/authentication/crypto";
import { ILogin } from "@/infrastructure/interfaces/ILogin";
import { Validation } from "@/infrastructure/validations";
import { LoginQueryRepository } from "@/application/login/queries";
import { ClientQueryRepository } from "@/application/client/query";

export class LoginService {
  async execute(payload: ILogin): Promise<any> {
    try {
      Validation.payload(payload, ["email", "password"]);

      const login: any = await new LoginQueryRepository().execute(
        payload.email,
      );

      const currentCryptPassword = login[0]?.Password;

      const validation = await Crypt.compare(
        payload.password,
        currentCryptPassword,
      );

      if (!validation) throw new Error("Senha inválida");

      const token = await JwtAuthentication.generate({
        Name: login[0]?.Name,
        UserUuid: login[0]?.Uuid,
        CreatedAt: login[0]?.CreatedAt,
      });
      return { token };
    } catch (error) {
      throw error;
    }
  }

  async updatePassword(payload: ILogin): Promise<boolean> {
    try {
      Validation.payload(payload, ["email", "password"]);

      const existUser = await new ClientQueryRepository().getByEmail(
        payload.email,
      );
      if (!existUser) throw new Error("Cliente não existente na base de dados");

      payload.password = await Crypt.hash(payload.password);
      const updated: any = await new LoginQueryRepository().update(
        payload.password,
        payload.email,
      );

      return updated.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }
}
