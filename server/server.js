import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();
const PORT = process.env.PORT || 8080;

import connectDb from "./config/dbConfig.js";
connectDb();
app.listen(PORT, () => {
<<<<<<< HEAD
  if (process.env.NODE_ENV === "development") {
=======
  if ((process.env.NODE_ENV === "development")) {
>>>>>>> 9e9e76520d9e5182e015ef6e96d2d156fe6daabc
    console.log(`server is running on port ${PORT} ...`);
    console.log(`http://localhost:${PORT}`);
  } else {
    console.log(`https://hive-19cc.onrender.com`);
  }
});
