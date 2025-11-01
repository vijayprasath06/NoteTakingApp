import express from 'express';
import dotenv from "dotenv";
import cors from 'cors';

import notesRouter from "./routes/notesRouter.js";
import connectDB from "./config/db.js";
import rateLimiter from "./middleware/RateLimiter.js";
dotenv.config(); 
const app=express();
app.use(cors({
    origin: 'http://localhost:5173',
}));
app.use(express.json());
app.use(rateLimiter);

app.use("/api/notes",notesRouter);
connectDB();
app.listen(5001, ()=>{
    console.log("Server running on port 5001");
});