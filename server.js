import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
const PORT = 3001;

connectDB().catch((err) => {
  console.log(err.message);
});

app.listen(PORT, () => {
  console.log(`Server listening at PORT ${PORT}`);
});

