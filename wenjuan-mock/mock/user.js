const Mock = require("mockjs");
const Random = Mock.Random;

module.exports = [
  {
    //获取用户信息
    url: "/api/user/info",
    method: "get",
    response: (req, res) => {
      return {
        errno: 0,
        data: {
          id: Random.id(),
          username: Random.title(),
          nickname: Random.cname(),
        },
        // errno: 1001,
        // msg: "获取用户信息失败",
      };
    },
  },
  {
    //登录
    url: "/api/user/login",
    method: "post",
    response: (req, res) => {
      return {
        errno: 0,
        data: {
          token: Random.string(32),
        },
      };
    },
  },
  {
    //注册
    url: "/api/user/register",
    method: "post",
    response: (req, res) => {
      return {
        errno: 0,
      };
    },
  },
];
