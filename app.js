const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");
const httpErrors = require("http-errors");
const addHeaders = require("./middlewares/addHeaders");
const {logger, errorLogger} = require("./middlewares/stackDriverLogger");
const {getResponseObject} = require("./helpers/supporter");
const cron = require("./cronlist.js");

const app = express();

app.use(cors());
app.use(helmet());

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(addHeaders());
app.use( logger );

app.get("/", (req, res, next)=> {
	res.status(200).json({ message  : `hello world ${  process.env.NODE_ENV}`});
});

app.get("/jobs", (req, res, next)=> {
  res.status(200).json({ message  : `hello world jobs ${  process.env.NODE_ENV}`});
});

app.get("/jobs/hello/", (req, res, next)=> {
  res.status(200).json({ message  : `hello world jobs ${  process.env.NODE_ENV}`});
});


// catch 404 and forward to error handler
app.use((req, res, next) => {
	next(httpErrors(404));
});
app.use( errorLogger );



cron.start();

// error handler
app.use((err, req, res, next) => {
	const response = getResponseObject();
	const status = err.status || 500;
	response.status = "error";
	response.message = err.message || "Internal Server Error";
	response.errorCode = err.error_code;
	res.status(status).json(response);
});

module.exports = app;
