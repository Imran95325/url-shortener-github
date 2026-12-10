import express from "express";
import { createShortURLController,redirectToOriginalURLController,renderUrlShortenerPageController,redirectToOriginalTextController} from "../controllers/shorten.controller.js";

const router = express.Router();
//  /api/shorten/

router.get('/',renderUrlShortenerPageController);

router.post("/",createShortURLController);


router.get("/tinygo/text/:Text_Code",redirectToOriginalTextController); // to get the text data or to redirect to the Original Text

router.get("/tinygo/:Shorten_Url",redirectToOriginalURLController); // to get the link or to redirect to the Oriignal link


export default router;
