import { createClient } from "redis";
import { REDIS_URI } from "../config/environment.config";

export const redisClient = createClient({
  url: REDIS_URI,
});

export function redisConnect() {
  redisClient
    .connect()
    .then(() => {
      console.log("redis connected successfully");
    })
    .catch((err) => {
      console.log("fail to connect to redis", err);
    });
}

export async function setIntoCache(
  key: string,
  value: string | number,
  expire: number,
) {
  await redisClient.set(key, value, { EX: expire });
}

export async function getFromCache(key: string) {
  return redisClient.get(key);
}

export async function deleteFromCache(key: string) {
  return redisClient.del(key);
}
