import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";

export function createServer() {
  const app = express();

  // CORS configuration - allow both localhost and production domains
  const allowedOrigins = [
    "http://localhost:8080",
    "http://localhost:3000",
    "http://127.0.0.1:8080",
    "http://127.0.0.1:3000",
    // Add your Netlify/Vercel production URLs here
    process.env.FRONTEND_URL,
    process.env.VITE_FRONTEND_URL,
  ].filter(Boolean) as string[];

  // Helper function to check if origin is a Netlify domain
  const isNetlifyDomain = (origin: string): boolean => {
    try {
      const url = new URL(origin);
      // Allow all *.netlify.app domains and netlify.com
      return (
        url.hostname.endsWith('.netlify.app') ||
        url.hostname.endsWith('.netlify.com') ||
        url.hostname === 'netlify.app' ||
        url.hostname === 'netlify.com'
      );
    } catch {
      return false;
    }
  };

  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (like mobile apps, Postman, etc.)
        if (!origin) return callback(null, true);
        
        // Check if origin is in allowed list
        if (allowedOrigins.includes(origin)) {
          callback(null, true);
        } 
        // Allow all Netlify domains (production)
        else if (isNetlifyDomain(origin)) {
          callback(null, true);
        }
        // In development, be more permissive
        else if (process.env.NODE_ENV === "development") {
          callback(null, true);
        } else {
          console.warn(`CORS: Origin not allowed: ${origin}`);
          callback(new Error("Not allowed by CORS"));
        }
      },
      credentials: true,
    })
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  return app;
}
