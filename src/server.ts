import app from "./app";
import config from "./config";
import { initDb } from "./db";

const main = async () => {
  await initDb();

  const port = Number(config.port ?? 3000);

  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
};

main().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});