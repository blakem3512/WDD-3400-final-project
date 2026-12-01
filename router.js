"use strict";

const httpStatus = require("http-status-codes");
const contentTypes = require("./contentTypes");
const utils = require("./utils");

// Stores route callbacks separated by HTTP method
const routes = {
  GET: {},
  POST: {}
};

// Handles incoming HTTP requests and falls back to error.html if unmatched
exports.handle = (req, res) => {
  try {
    if (routes[req.method] && routes[req.method][req.url]) {
      routes[req.method][req.url](req, res);
    } else {
      throw new Error("Route not found");
    }
  } catch (e) {
    res.writeHead(httpStatus.OK, contentTypes.html);
    utils.getFile("views/error.html", res);
  }
};

// Registers a callback for a GET URL
exports.get = (url, action) => {
  routes.GET[url] = action;
};

// Registers a callback for a POST URL
exports.post = (url, action) => {
  routes.POST[url] = action;
};