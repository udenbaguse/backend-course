import express from "express";
import AuthRouter from "./routes/auth.route.js";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/auth", AuthRouter);

const server = app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});
