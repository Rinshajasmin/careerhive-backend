import cookieParser from "cookie-parser";
import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";
import connectDB from "./config/db";
import authRouter from "./routes/auth.routes";
import adminRoutes from "./routes/admin.routes";
import freelancerProfileRoutes from "./routes/freelancer-profile.routes"
import recruiterProfileRoutes from "./routes/recruiter-profile.routes"
import { errorHandler } from "./middlewares/error.middleware";



const app = express(); 
const PORT = process.env.PORT;

app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true,               // allows cookies to be sent
}));

//app.use(cors());
app.use(cookieParser());

// app.use(express.json());
app.use(express.json({ limit: "10mb" }));
connectDB();

app.use('/auth',authRouter)
app.use("/admin", adminRoutes);
app.use("/freelancer/profile", freelancerProfileRoutes);
app.use("/recruiter/profile", recruiterProfileRoutes);



// Test route
app.get("/", (req: Request, res: Response) => {
  res.send("CareerHive Backend Server Running ");
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
