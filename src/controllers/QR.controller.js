import ExpressError from "../Utils/ExpressError.js";
import { JoiTextValidation, JoiUrlValidation } from "../schema.js";
import validateUrl from "../Utils/ValidateURL.js";

import GenerateQR from "../Utils/QR_Generator.js"; // adjust the path

async function qrCodeController(req, res, next) {
  try {
    const { URL_OR_TEXT } = req.body || {};
    console.log(req.body);
    
    const url_check = validateUrl(URL_OR_TEXT);
    const { error } =
      url_check === "url"
        ? JoiUrlValidation.validate(req.body)
        : JoiTextValidation.validate(req.body);

    if (error) {
      throw new ExpressError(400, error.details[0].message);
    }

    const Qr = await GenerateQR(URL_OR_TEXT);
    res.render("qr_result", { Qr });
  } catch (err) {
    next(err);
  }
}

export default qrCodeController;
