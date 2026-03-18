import { Injectable, HttpException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Answer, AnswerDocument } from './schema/answer.schema';

@Injectable()
export class AnswerService {
  constructor(
    @InjectModel(Answer.name) private answerModel: Model<AnswerDocument>,
  ) {}
  async create(answerInfo: Answer): Promise<AnswerDocument> {
    if (!answerInfo.questionId || !answerInfo.answerList) {
      throw new HttpException('questionId and answerList are required', 400);
    }
    const createdAnswer = new this.answerModel(answerInfo);
    return createdAnswer.save();
  }
  async countByQuestionId(questionId: string) {
    if (!questionId) {
      return 0;
    }
    return this.answerModel.countDocuments({ questionId });
  }
  async findAllByQuestionId(
    questionId: string,
    opt: {
      page?: number;
      pageSize?: number;
    },
  ) {
    if (!questionId) {
      return [];
    }
    const { page = 1, pageSize = 10 } = opt;
    const answerList = await this.answerModel
      .find({ questionId })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .exec();
    return answerList;
  }
}
