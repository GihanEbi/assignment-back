import express from "express";
import cors from "cors";
import http from "http";
import { errorHandler } from "./middlewares/errorHandler";
import createIdeaTable from "./data/createIdeaTable";
import ideaRouter from "./routes/ideaRoutes";

const PORT = process.env.PORT || 5001; // Your defined port
const app = express();

app.use(
  cors({
    origin: "http://localhost:3000", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

const server = http.createServer(app);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/ideas", ideaRouter);

app.use(errorHandler);

createIdeaTable();

server.listen({ port: PORT, host: "0.0.0.0" }, () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT} with Socket.io`);
});
