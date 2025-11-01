import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
  try {
    // We will fix this "my-limit-key" in the next step
    const { success } = await ratelimit.limit("my-limit-key"); 

    if (!success) {
      return res.status(429).json({
        message: "Too many requests, please try again later",
      });
    }

    // If success, move to the next middleware
    next();
    
  } catch (error) {
    console.log("Rate limit error", error);
    next(error); // Pass error to your global error handler
  }
};

export default rateLimiter;