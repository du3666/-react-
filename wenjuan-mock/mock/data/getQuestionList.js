// 生成10条问卷列表
const Mock = require("mockjs");
const Random = Mock.Random;
function getQuestionList(
  len = 10,
  isDeleted = false,
  isStar = false,
  page = 1,
  pageSize = 10,
) {
  const list = [];
  for (let i = 0; i < len; i++) {
    list.push({
      _id: Random.id(),
      title: Random.ctitle(),
      isPublished: Random.boolean(),
      createdAt: Random.datetime(),
      answerCount: Random.integer(50, 100),
      isDeleted,
      isStar,
    });
  }
  return list;
}
module.exports = getQuestionList;
