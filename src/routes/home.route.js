import express from 'express';
import {HomePage} from '../controllers/home.controller.js' 

const router = express.Router();

  // /api/home
router.get("/",HomePage);

export default  router;