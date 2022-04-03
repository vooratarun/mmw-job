const express = require("express");

const router = express.Router();

const paramValidator = require("../../middlewares/paramsValidator");
const { catchErrors } = require("../../middlewares/errorHandlers");
const controller = require("../../controllers/");



module.exports = router;
