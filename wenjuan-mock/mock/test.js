const Mock = require("mockjs");
const Random = Mock.Random;

module.exports = [
  {
    url: "/api/test",
    method: "get",
    response: (req, res) => {
      return {
        errno: 0,
        data: {
          name: Random.cname(),
          age: Random.integer(18, 60),
          email: Random.email(),
          date: Random.date(),
        },
      };
    },
  },
];
