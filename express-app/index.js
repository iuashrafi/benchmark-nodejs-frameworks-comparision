// express-app/index.js
import express from "express";
const app = express();

app.get("/ping", (req, res) => res.send("pong"));
app.post("/echo", (req, res) => res.json(req.body));

app.listen(3001, () => console.log("Express running on 3001"));
