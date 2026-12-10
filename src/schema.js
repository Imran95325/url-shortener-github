import Joi from "joi";

const JoiUrlValidation = Joi.object({
  URL_OR_TEXT: Joi.string()
    .trim()
    .max(1000)
    .uri({
      scheme: ['http', 'https'],
    })
    .required()
    .messages({
      "string.empty": "URL IS REQUIRED",
      "any.required": "URL IS REQUIRED",
      "string.max": "URL CANNOT EXCEED 1000 CHARACTERS",
      "string.uri": "PLEASE ENTER A VALID URL",
    }),
}).required();

const JoiTextValidation = Joi.object({
  URL_OR_TEXT: Joi.string()
    .trim()
    .max(5000)
    .required()
    .messages({
      "string.empty": "Text is required to generate a QR code",
      "any.required": "Text is required to generate a QR code",
      "string.max": "Text is too long for a QR code",
    }),
}).required();





export {JoiUrlValidation,JoiTextValidation};

