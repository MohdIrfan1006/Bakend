import { app } from "./app.js";
import dotenv from "dotenv";
dotenv.config();

console.log("URI =", process.env.MONGODB_URI);

import connectDB from "./db/index.js";

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running at port : ${process.env.PORT || 8000}`);
    });
  })
  .catch((err) => {
    console.log("MONGO db connection failed !!! ", err);
  });
