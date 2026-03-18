const test = require("./test");
const question = require("./question");
const stat = require("./stat");
const user = require("./user");
const answer = require("./answer");
const mockList = [...test, ...question, ...stat, ...user, ...answer];
module.exports = mockList;
