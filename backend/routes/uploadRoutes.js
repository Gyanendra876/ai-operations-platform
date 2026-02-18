const express = require("express");
const router = express.Router();
const multer = require("multer");
const { uploadDocument } = require("../controllers/uploadController");

const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("file"), uploadDocument);

module.exports = router;
