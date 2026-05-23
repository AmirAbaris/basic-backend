import express, { NextFunction, Request, Response } from "express";

const app = express();
const port = 4000; // hardcoded for now

// logger -- basic
const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
};

app.use(logger);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/users", (req, res) => {
  const { name } = req.body;
  const newUser: { name: string } = { name };
  res.status(200).json({ users: [newUser] });
});

app.post("/users", (req, res) => {
  res.status(200).json({ users: [] });
});

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
