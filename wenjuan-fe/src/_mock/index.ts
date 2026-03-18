import Mock from "mockjs";

Mock.mock("/api/test", "get", () => {
  return {
    code: 0,
    msg: "success",
    data: {
      list: [
        {
          id: 1,
          name: "张三",
          age: 18,
          time: `${Date.now()}`,
        },
      ],
    },
  };
});
