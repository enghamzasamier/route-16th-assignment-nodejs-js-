import { IUserReaction } from "../../../core";
import { BaseDataRepository } from "../base-data.repository";
import { UserReaction } from "../schemas/reaction.schema";

export class UserReactionRepository extends BaseDataRepository<IUserReaction> {
  constructor() {
    super(UserReaction);
  }
}
