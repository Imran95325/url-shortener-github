const prefix = "tinygo/";

import ShortId from "../Utils/urlShortenerHelper.js";
import urlModel from "../Model/url.model.js";
import ExpressError from "../Utils/ExpressError.js";
import validateUrl from "../Utils/ValidateURL.js";
import { JoiUrlValidation, JoiTextValidation } from "../schema.js";


async function renderUrlShortenerPageController(req, res) {
  res.status(200).render("shortner.ejs");
}

async function createShortURLController(req, res, next) {
  try {
    const { URL_OR_TEXT } = req.body || {};
    const url_check = validateUrl(URL_OR_TEXT);

    
    const { error } =
      url_check === "url"
        ? JoiUrlValidation.validate(req.body)
        : JoiTextValidation.validate(req.body);

    if (error) {
      throw new ExpressError(400, error.details[0].message);
    }

    const Short_Code = ShortId();

    const data = await urlModel.create({
      ORIGINAL_CONTENT: URL_OR_TEXT,
      SHORT_URL: prefix + Short_Code,
      CONTENT_TYPE: url_check === "url" ? "url" : "text",
    });
return res.status(201).render("result.ejs", {
  shortenedUrl: data.SHORT_URL,
  linkPath: data.CONTENT_TYPE === "text"
    ? `/api/shorten/tinygo/text/${Short_Code}`
    : `/api/shorten/tinygo/${Short_Code}`,
});
    // return res.status(201).render("result.ejs", {
    //   shortenedUrl: data.SHORT_URL,
    // });

  } catch (err) {
    console.log(err.message);
    next(err);
  }
}

async function redirectToOriginalURLController(req, res, next) {
  try {
    const Short_Code = req.params.Shorten_Url;

    const Redirect_Url = await urlModel.findOne({
      SHORT_URL: prefix + Short_Code,
      CONTENT_TYPE: "url",
    });

    if (!Redirect_Url) {
      throw new ExpressError(404, "This Shortened URL does not exist");
    }

    return res.redirect(`${Redirect_Url.ORIGINAL_CONTENT}`);
  } catch (err) {
    console.log(err.message);
    next(err);
  }
}

async function redirectToOriginalTextController(req, res, next) {
  try {
    const Text_Code = req.params.Text_Code;// i dont know why const{Text_Code} does not work


    const Redirect_Url = await urlModel.findOne({
      SHORT_URL: prefix + Text_Code,
      CONTENT_TYPE: "text",
    });

   
    if (!Redirect_Url) {
      throw new ExpressError(404, "The Shortened Text does not exist");
    }
    return res.render("Text_result.ejs", {
      Text: Redirect_Url.ORIGINAL_CONTENT,
    });
  } catch (err) {
    console.log(err.message);
    next(err);
  }
}

export {
  createShortURLController,
  redirectToOriginalURLController,
  renderUrlShortenerPageController,
  redirectToOriginalTextController,
};
