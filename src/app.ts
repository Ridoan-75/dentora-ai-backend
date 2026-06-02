import express, { Application, Request, Response } from "express";
import cors from "cors";


// Initialize Express application
const app: Application = express();

// Parse incoming JSON requests
app.use(express.json());

// Enable Cross-Origin Resource Sharing (CORS)
app.use(cors());

// Health check endpoint
app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Dentora AI Backend is running",
    status: "active",
    timestamp: new Date().toISOString(),
  });
});

// Add additional routes here
// app.use('/api/v1/users', userRouter);
// app.use('/api/v1/auth', authRouter);

export default app;
