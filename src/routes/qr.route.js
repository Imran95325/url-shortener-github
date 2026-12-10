import express from "express";
import qrCodeController from "../controllers/QR.controller.js";


const router = express.Router();

//  /api/generate-qr

router.post("/", qrCodeController); // genreate qr 

export default router;
