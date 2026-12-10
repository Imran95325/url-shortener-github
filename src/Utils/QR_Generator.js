import QRCode from 'qrcode';
import ExpressError from './ExpressError.js';



async function GenerateQR(text) {
  try {
    const qrcode = await QRCode.toDataURL(text);
    // console.log(qrcode);
    return qrcode;
    
  } catch (err) {
    throw new ExpressError(500,"QR cannot be generated try again after sometime  from main");
  }
}


export default GenerateQR;
