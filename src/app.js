import express from "express";
import ExpressError from "./Utils/ExpressError.js";
import HomeRouter from "../src/routes/home.route.js"; // home router
import ShortenRouter from "../src/routes/shorten.route.js"; // shorten router
import QRRouter from "./routes/qr.route.js"
import path from "path";
import { fileURLToPath } from "url";
import { log } from "console";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // give path like this
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/home", HomeRouter); // dont use here HomeRouter.router when you use defalt export
app.use("/api/shorten", ShortenRouter);
app.use('/api/generate-qr',QRRouter);




app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});


app.use((err, req, res, next) => {
  let { status = 500, message = "Error" } = err;
  console.log(err.status, err.message);

  res.status(status).render("error.ejs", { message, status });
});

export default app;
