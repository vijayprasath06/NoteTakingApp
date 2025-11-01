import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

import dotenv from "dotenv";

dotenv.config();

const ratelimit = new Ratelimit({
  // Corrected line: removed the "!"
  redis: Redis.fromEnv(), 
  limiter: Ratelimit.slidingWindow(100, "60 s"),
  analytics: true, // Optional: but recommended for monitoring
  prefix: "my_app_ratelimit", // Optional: to namespace your keys
});

export default ratelimit;