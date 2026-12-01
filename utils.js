"use strict";

const fs = require("fs");
const httpStatus = require("http-status-codes");
const contentTypes = require("./contentTypes");

module.exports = {
  // Reads a file relative to FinalProject and sends its contents in the response
  getFile: (file, res) => {
    fs.readFile(`./${file}`, (error, data) => {
      if (error) {
        res.writeHead(httpStatus.INTERNAL_SERVER_ERROR, contentTypes.html);
        res.end("There was an error serving content!");
        return;
      }
      res.end(data);
    });
  }
};