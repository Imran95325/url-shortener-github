import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
 ORIGINAL_CONTENT	: {
    type: String,
    trim: true,
    max : 5000,
    required: [true, "TEXT OR URL IS REQUIRED"],
  },
  SHORT_URL: {
    type: String,
    trim: true,
    unique: true,
    required: [true, "SHORT URL IS REQUIRED"],
  },
  CONTENT_TYPE:{
    type : String,
    trim : true,
    required: [true, "CONTENT TYPE IS REQUIRED"],
    lowercase : true,
     enum: {
    values: ["url", "text"],
    message: "CONTENT_TYPE must be either url or text",
  },

  },
  createdAt: {
  type: Date,
  default: Date.now,
  expires: 86400, // 24 hours
}
});

const urlModel = mongoose.model("Url", urlSchema);

export default urlModel;
