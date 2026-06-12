import { createServer } from "./app";
import { env } from "./config/env";

const { server } = createServer();

server.listen(env.port, () => {
  console.log(`Food For Body backend listening on port ${env.port}`);
});
