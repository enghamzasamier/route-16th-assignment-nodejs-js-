import { IUser } from "./user.contract";

declare module "express-serve-static-core" {
  interface Request {
    user: IUser;
    token: string;
  }
}
