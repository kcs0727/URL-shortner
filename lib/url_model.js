import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  shorturl: {
    type: String,
    required: true,
    unique: true,
  },
});

export default mongoose.models.Url || mongoose.model("Url", urlSchema);