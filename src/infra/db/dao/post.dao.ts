import { IPost } from "../../../core";
import { BaseDataRepository } from "../base-data.repository";
import { Post } from "../schemas/post.schema";

export class PostRepository extends BaseDataRepository<IPost> {
  constructor() {
    super(Post);
  }
}
