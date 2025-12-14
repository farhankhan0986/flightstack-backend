const crypto = require("crypto");

function generatePNR() {
  return crypto.randomBytes(4).toString("hex").substring(0, 6).toUpperCase();
}

module.exports = generatePNR;