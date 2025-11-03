import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  description: String,
  imageUrl: String,
  location: {
    latitude: Number,
    longitude: Number
  },
  status: { type: String, default: "pending" } // pending, verified, rejected
}, { timestamps: true });

export default mongoose.model("Report", reportSchema);
