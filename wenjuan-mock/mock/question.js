const Mock = require("mockjs");
const Random = Mock.Random;
const getQuestionList = require("./data/getQuestionList");
const getComponentList = require("./data/getComponentList");
module.exports = [
  {
    //获取单个问卷详情
    url: "/api/question/:id",
    method: "get",
    response: (req, res) => {
      return {
        errno: 0,
        data: {
          id: Random.id(),
          title: Random.ctitle(),
          desc: "问卷描述",
          js: "",
          css: "",
          isPublished: true,
          isDeleted: false,
          componentList: getComponentList(),
        },

        // errno: 1,
        // msg: "获取问卷详情失败",
      };
    },
  },
  {
    url: "/api/question",
    method: "post",
    response: (req, res) => {
      return {
        errno: 0,
        data: {
          id: Random.id(),
        },
      };
    },
  },
  // 获取（查询）问卷列表
  {
    url: "/api/question",
    method: "get",
    response: (ctx) => {
      // console.log(ctx.query);
      const isDeleted = ctx.query.isDeleted === "true";
      const isStar = ctx.query.isStar === "true";
      const page = parseInt(ctx.query.pageNum) || 1;
      const pageSize = parseInt(ctx.query.pageSize) || 10;
      return {
        errno: 0,
        data: {
          total: Random.integer(1, 100), // 总数，分页
          list: getQuestionList(10, isDeleted, isStar),
        },
      };
    },
  },
  {
    //更新问卷
    url: "/api/question/:id",
    method: "patch",
    response: (req, res) => {
      return {
        errno: 0,
      };
    },
  },
  //问卷复制
  {
    url: "/api/question/duplicate/:id",
    method: "post",
    response: () => {
      return {
        errno: 0,
        data: {
          id: Random.id(),
        },
      };
    },
  },
  //批量彻底删除
  {
    url: "/api/question",
    method: "delete",
    response: () => {
      return {
        errno: 0,
      };
    },
  },
];
