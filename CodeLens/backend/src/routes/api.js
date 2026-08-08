const express = require("express");
const codeController = require("../controllers/codeController");
const { aiLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok", app: "CodeLens" });
});

router.post("/explain", aiLimiter, codeController.explain);
router.post("/debug", aiLimiter, codeController.debug);
router.post("/explain-error", aiLimiter, codeController.explainError);

module.exports = router;
