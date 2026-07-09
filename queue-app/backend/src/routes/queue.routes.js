const express = require("express");
const auth = require("../middleware/auth");
const { listQueues, createQueue, getQueue, deleteQueue } = require("../controllers/queue.controller");

const router = express.Router();

router.use(auth); // every route below requires login

router.get("/", listQueues);
router.post("/", createQueue);
router.get("/:id", getQueue);
router.delete("/:id", deleteQueue);

module.exports = router;
