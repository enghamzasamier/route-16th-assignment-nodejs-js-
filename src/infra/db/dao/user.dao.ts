import { IUser } from "../../../core";
import { BaseDataRepository } from "../base-data.repository";
import { User } from "../schemas/user.schema";

export class UserRepository extends BaseDataRepository<IUser> {
  constructor() {
    super(User);
  }
}
