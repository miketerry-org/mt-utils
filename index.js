// index.js:

"use strict";

/**
 * Reads a string environment variable.
 */
function envString(name, defaultValue = "") {
  const value = process.env[name];

  return value === undefined || value === "" ? defaultValue : value;
}

/**
 * Reads a numeric environment variable.
 */
function envNumber(name, defaultValue) {
  const value = process.env[name];

  if (value === undefined || value === "") {
    return defaultValue;
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    throw new Error(`Invalid numeric environment variable: ${name}`);
  }

  return number;
}

module.exports = { envString, envNumber };
