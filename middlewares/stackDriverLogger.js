/* eslint-disable no-param-reassign */
const { createLogger, format, transports, Logger } = require("winston");

const {LoggingWinston} = require("@google-cloud/logging-winston");
const { logger, errorLogger } = require("express-winston");
const moment = require("moment");

const timeFormatFn = ()=> moment().format("LLLL");

const {Console} = transports;

const stackDriverLogger = createLogger({
	level: "info",
	format: format.combine(
		format.json()
	),
	transports: [
		new Console()
	],
	exceptionHandlers: [
		new Console()
	],
	timestamp: timeFormatFn()
});

const expressLoggerOptions = {
	winstonInstance : stackDriverLogger,
	meta: true,
	msg: "HTTP {{req.method}} {{req.url}} {{res.statusCode}}",
	expressFormat: true,
	json: true,
	colorize: true,
	requestFilter: (req, propName)=> {
		if(propName==="headers") {
			delete req[propName].authorization;
			delete req[propName].db;
		}
		return req[propName];
	},
	requestWhitelist: ["headers", "httpVersion", "method", "query", "originalUrl", "url", "body", "x_correlation_id"],
	responseWhitelist: ["body", "statusCode", "headers"],
	ignoreRoute: (req, res)=>  true,
	level : (req, res)=> {
		let level = "";
		if (res.statusCode >= 100) { level = "info"; }
		if (res.statusCode >= 400) { level = "warn"; }
		if (res.statusCode >= 500) { level = "error"; }
		// Ops is worried about hacking attempts so make Unauthorized and Forbidden critical
		if (res.statusCode === 401 || res.statusCode === 403) { level = "critical"; }
		return level;
	},
	dynamicMeta: (req, res)=> ({
	    type: `jobs-${process.env.NODE_ENV}`
	})
};

module.exports.logger = logger(expressLoggerOptions);
module.exports.errorLogger = errorLogger(expressLoggerOptions);
