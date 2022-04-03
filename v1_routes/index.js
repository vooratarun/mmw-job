const express = require("express");

const router = express.Router();

const jobsRouter = require("./jobs");

router.use("/", jobsRouter);

module.exports = router;
