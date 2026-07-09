const express = require("express");
const auth = require("../middleware/auth");
const { getAnalytics } = require("../controllers/analytics.controller");

const router = express.Router();

router.use(auth);

router.get("/:queueId", getAnalytics);

module.exports = router;
