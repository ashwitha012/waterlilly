import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import surveyRoutes from "./routes/survey";
const app=express();
app.use(cors());
app.use(express.json());
app.use("/api",authRoutes);
app.use("/api/survey",surveyRoutes);
app.listen(4000,()=>
console.log("backend running on http://localhost:4000")
);
