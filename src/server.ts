import express from "express";
import users from "./http/handlers/users.js";
import orders from "./http/handlers/orders.js";
import { health } from "./http/handlers/health.js";

const app = express();
app.use(express.json());
app.use("/users", users);
app.use("/orders", orders);
app.get("/health", health);

export default app;
