import Report from "../models/report.js";
import cloudinary from "../utils/cloudinary.js";
import fs from "fs";

export const createReport = async (req, res) => {
  try {
    const { description, latitude, longitude } = req.body;

    // upload image to cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "road_reports"
    });

    // remove local temp file
    fs.unlinkSync(req.file.path);

    const newReport = await Report.create({
      user: req.user._id,
      description,
      imageUrl: result.secure_url,
      location: { latitude, longitude },
      status: "pending"
    });

    res.json({ message: "Report submitted successfully", newReport });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllReports = async (req, res) => {
  try {
    // show only verified reports for public
    const reports = await Report.find({ status: "verified" }).populate("user", "name");
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// optional: admin verify route
export const verifyReport = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: "Report not found" });

    report.status = "verified";
    await report.save();

    res.json({ message: "Report verified", report });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
