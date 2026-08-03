import express, { Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db";
import authRouter from "./routes/auth.routes";



dotenv.config();
const app = express(); 
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());
connectDB();

app.use('/auth',authRouter)


// Test route
app.get("/", (req: Request, res: Response) => {
  res.send("CareerHive Backend Server Running ");
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
