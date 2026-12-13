import express from "express";
import generateCode from "../utils/generateCode.js";
import urlModel from "../models/url.model.js";
const router = express.Router();

//@POST /api/url

router.post("/", async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return res.status(400).json({ error: "Invalid URL format" });
  }

  if (url.length > 2048) {
    return res.status(400).json({ error: "URL is too long" });
  }

  const code = generateCode();

  const newUrl = await urlModel.create({
    originalUrl: url,
    shortCode: code,
  });
  return res.status(201).json({
    message: "URL shortened successfully",
    data: {
      originalUrl: newUrl.originalUrl,
      shortCode: newUrl.shortCode,
    },
  });
});

//@GET /api/url

router.get("/", async (req, res) => {
  const urls = await urlModel.find();

  return res.status(200).json({
    message: "URLs fetched successfully",
    data: {
      urls,
    },
  });
});

//@DELETE /api/url/:id

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const deletedUrl = await urlModel.findByIdAndDelete(id);

  if (!deletedUrl) {
    return res.status(404).json({ error: "URL not found" });
  }

  return res.status(200).json({
    message: "URL deleted successfully",
    data: {
      id: deletedUrl._id,
      originalUrl: deletedUrl.originalUrl,
      shortCode: deletedUrl.shortCode,
    },
  });
});

export default router;
