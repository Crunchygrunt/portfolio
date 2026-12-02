import express from "express";
import { registerVercelRoutes } from "./server/vercel-app.js";

const app = express();
registerVercelRoutes(app);

export default app;
