import express from "express";

const app = express();



//#### middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



//#### routes

// ------- Health Check Routes -----
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

// ------- Todo Routes -----
import todoRouter from "./routes/todo.routes.js";
app.use("/api/v1/todos", todoRouter);






export default app;