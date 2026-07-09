const express = require("express");
const auth = require("../middleware/auth");
const { addToken, moveToken, serveToken, cancelToken } = require("../controllers/token.controller");

const router = express.Router();

router.use(auth);

router.post("/queues/:queueId/tokens", addToken);
router.patch("/tokens/:id/move", moveToken);
router.patch("/tokens/:id/serve", serveToken);
router.patch("/tokens/:id/cancel", cancelToken);

module.exports = router;
