import ExpressError from "../Utils/ExpressError.js";

async function HomePage(req, res, next) {
  res.status(200).render("home.ejs");
}

export { HomePage };
