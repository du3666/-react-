module.exports = [
  {
    //收集新建答卷
    url: "/api/answer",
    method: "post",
    response: () => {
      return {
        errno: 0,
      };
    },
  },
];
