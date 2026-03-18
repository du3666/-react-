import { Injectable } from '@nestjs/common';
import { QuestionService } from '../question/question.service';
import { AnswerService } from '../answer/answer.service';

@Injectable()
export class StatService {
  constructor(
    private readonly questionService: QuestionService,
    private readonly answerService: AnswerService,
  ) {}
  private _getRadioOptText(value, props: any = []) {
    const { options = [] } = props;
    const length = options.length;
    for (let i = 0; i < length; i++) {
      const item = options[i];
      if (item.value === value) {
        return item.text;
      }
    }
    return '';
  }
  private _getCheckboxOptText(values, props: any = []) {
    const { list = [] } = props;
    const length = list.length;
    let text = '';
    for (let i = 0; i < length; i++) {
      const item = list[i];
      if (values.includes(item.value)) {
        text += item.text + '、';
      }
    }
    return text;
  }
  private _getAnswerInfo(question, answerList: any[] = []) {
    const res: Record<string, any> = {};
    const { componentList = [] } = question;
    answerList.forEach((item) => {
      const { componentFeId, componentId, value = [] } = item;
      const feId = componentFeId || componentId;
      const comp = componentList.filter((item) => item.fe_id === feId)[0];
      if (!comp) return;
      const { type, props = {} } = comp;
      if (type === 'QuestionRadio') {
        res[feId] = this._getRadioOptText(value, props);
      } else if (type === 'QuestionCheckbox') {
        // 复选框：确保传入的是数组进行匹配
        const values = Array.isArray(value) ? value : [value];
        res[feId] = this._getCheckboxOptText(values, props);
      } else {
        res[feId] = value.toString();
      }
    });
    return res;
  }
  //获取单个问卷的统计数据
  async getQuestionStatListAndCount(
    questionId: string,
    opt: {
      page?: number;
      pageSize?: number;
    },
  ) {
    const { page = 1, pageSize = 10 } = opt;
    const noData = {
      list: [],
      count: 0,
    };
    if (!questionId) {
      return noData;
    }
    const question = await this.questionService.findOne(questionId);
    if (!question) {
      return noData;
    }
    const answerCount = await this.answerService.countByQuestionId(questionId);
    if (!answerCount) {
      return noData;
    }
    const answerList = await this.answerService.findAllByQuestionId(
      questionId,
      {
        page,
        pageSize,
      },
    );
    const statList = answerList.map((item) => {
      return {
        _id: item._id,
        ...this._getAnswerInfo(question, item.answerList),
      };
    });
    return {
      list: statList,
      total: answerCount,
    };
  }

  //获取单个组件的统计数据
  async getComponentStat(questionId: string, componentFeId: string) {
    if (!questionId || !componentFeId) {
      return [];
    }
    //获取问卷
    const question = await this.questionService.findOne(questionId);
    if (!question) {
      return [];
    }
    //获取组件
    const { componentList = [] } = question;
    const component = componentList.filter(
      (item) => item.fe_id === componentFeId,
    )[0];
    if (!component) {
      return [];
    }
    const { type, props = {} } = component;
    if (type !== 'QuestionRadio' && type !== 'QuestionCheckbox') {
      return [];
    }
    const total = await this.answerService.countByQuestionId(questionId);
    if (!total) {
      return [];
    }
    //获取答卷列表
    const answerList = await this.answerService.findAllByQuestionId(
      questionId,
      {
        page: 1,
        pageSize: total,
      },
    );
    //累加各个value数量
    const countInfo: Record<string, number> = {};
    answerList.forEach((item) => {
      const { answerList = [] } = item;
      answerList.forEach((answerItem) => {
        const feId =
          answerItem.componentFeId || (answerItem as any).componentId;

        if (feId === componentFeId) {
          const { value } = answerItem as { value: string | string[] };
          // 处理数组或字符串
          const values = Array.isArray(value) ? value : [value];
          values.forEach((v) => {
            countInfo[v] = (countInfo[v] || 0) + 1;
          });
        }
      });
    });
    //整理数据
    const list = [] as { name: string; count: number }[];
    for (const key in countInfo) {
      let text = '';
      if (type === 'QuestionRadio') {
        text = this._getRadioOptText(key, props);
      } else if (type === 'QuestionCheckbox') {
        text = this._getCheckboxOptText([key], props);
      }
      list.push({
        name: text,
        count: countInfo[key],
      });
    }
    return list;
  }
}
