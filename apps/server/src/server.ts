import app from "./app.js";
import connectDB from "./config/db.config.js";
import env from "./config/env.config.js";






try {
  await connectDB();
  app.listen(env.port, () => console.log(`Server is running on port ${env.port}`));
} catch (error) {
  console.error("Cannot connect to the database:", error);
  process.exit(1);
}





