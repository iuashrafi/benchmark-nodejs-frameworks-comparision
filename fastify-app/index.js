// fastify-app/index.js
import Fastify from "fastify";
const app = Fastify();

app.get("/ping", async () => "pong");
app.post("/echo", async (req) => req.body);

app.listen({ port: 3002 }, () =>
  console.log("Fastify running on 3002")
);
