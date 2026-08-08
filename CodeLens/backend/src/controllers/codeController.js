const aiService = require("../services/aiService");
const { validateCodePayload, validateErrorPayload } = require("../validators/inputValidator");

async function explain(req, res, next) {
  try {
    const payload = validateCodePayload(req.body);
    const result = await aiService.explainCode(payload);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function debug(req, res, next) {
  try {
    const payload = validateCodePayload(req.body);
    const result = await aiService.debugCode(payload);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function explainError(req, res, next) {
  try {
    const payload = validateErrorPayload(req.body);
    const result = await aiService.explainError(payload);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = { explain, debug, explainError };
