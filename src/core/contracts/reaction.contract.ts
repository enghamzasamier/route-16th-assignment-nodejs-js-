import { Types } from "mongoose";
import { ON_MODEL, SYS_REACTION } from "../enumerations/app-enums";

export interface IUserReaction {
  userId: Types.ObjectId;
  refId: Types.ObjectId;
  onModel: ON_MODEL;
  reaction: SYS_REACTION;
}
