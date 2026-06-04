import express, { NextFunction, Request, Response } from "express";
import { authRouter, postRouter } from "./web/features";
import { BadRequestException } from "./core";
import { connectDB } from "./infra/db/mongo-connection";
import { redisConnect } from "./infra/db/redis-client";

// bootstrap application
export function bootstrap() {
  const app = express();
  const port = 3000;

  // connect to mongodb database
  connectDB();
  // connect to redis store
  redisConnect();

  app.use(express.json());

  // router mapping
  app.use("/auth", authRouter);
  app.use("/post", postRouter);

  // global error handler
  app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
    return res.status((error.cause as number) || 500).json({
      message: error.message,
      success: false,
      details: error instanceof BadRequestException ? error.details : undefined,
    });
  });

  app.listen(port, () => {
    console.log(`Server started on port http://localhost:${port}`);
  });
}
