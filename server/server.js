import dotenv from "dotenv";
dotenv.config(); // ✅ Load environment variables from .env file

import express from "express";
import cors from "cors";

import connectDB from "./configs/mongodb.js";
import { connectCloudinary } from "./configs/cloudinary.js";

import { clerkMiddleware } from "@clerk/express";
import { clerkwebhook } from "./controllers/webhooks.js";

import router from "./routes/educatorRoutes.js";
import courseRouter from "./routes/courseRoutes.js";
import userRouter from "./routes/userRoutes.js";

// ✅ Initialize Express app
const app = express();

// ✅ Connect to MongoDB
await connectDB();

// ✅ Connect to Cloudinary (for uploading images/videos)
await connectCloudinary();

/**
 * ✅ CORS Configuration
 * This allows your frontend (React/Vite) to communicate with your backend.
 * You only allow local frontend URLs because you said you don't use Vercel.
 */
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests that have no origin (Postman, server-to-server)
      if (!origin) return callback(null, true);

      // Allow localhost / 127.0.0.1 on any port (local development)
      const isLocalDevOrigin =
        /^http:\/\/localhost:\d+$/.test(origin) ||
        /^http:\/\/127\.0\.0\.1:\d+$/.test(origin);
      if (isLocalDevOrigin) {
        return callback(null, true);
      }

      // Allow the deployed frontend (set FRONTEND_URL in .env)
      if (process.env.FRONTEND_URL && origin === process.env.FRONTEND_URL) {
        return callback(null, true);
      }

      // Block everything else
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true, // ✅ Allow cookies/auth headers
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

/**
 * ✅ Clerk Webhook Route
 * IMPORTANT: Clerk webhooks need RAW BODY for signature verification.
 * That’s why we use express.raw() here.
 * This route must be ABOVE express.json()
 */
app.post("/clerk", express.raw({ type: "application/json" }), clerkwebhook);

// ✅ JSON parser for all normal API routes
app.use(express.json());

// ✅ Clerk Authentication Middleware (protects and verifies users)
app.use(clerkMiddleware());

/**
 * ✅ Test Route
 * This helps you check if your backend is running correctly.
 */
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ Main API Routes
app.use("/api/educator", router);
app.use("/api/courses", courseRouter);
app.use("/api/user", userRouter);

/**
 * ✅ 404 Not Found Handler
 * Runs if no API route matches the request URL
 */
app.use((req, res, next) => {
  const error = new Error(`Can't find ${req.originalUrl} on this server!`);
  error.statusCode = 404;
  next(error);
});

/**
 * ✅ Global Error Handler
 * This catches and sends errors in a clean JSON format
 */
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    status: "error",
    message: err.message,
  });
});

// ✅ Server Port
const PORT = process.env.PORT || 5000;

// ✅ Start Backend Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
