import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Question, QuestionDocument } from './schemas/question.schema';
import { UpdateQuestionDto } from './dto/dto';
import { DeleteResult } from 'mongoose';
import mongoose from 'mongoose';
import { nanoid } from 'nanoid';

@Injectable()
export class QuestionService {
  constructor(
    //依赖注入
    @InjectModel(Question.name)
    private questionModel: Model<QuestionDocument>,
  ) {}
  async findOne(id: string) {
    return this.questionModel.findById(id).exec();
  }
  async create(username: string) {
    const question = new this.questionModel({
      title: '问卷标题' + Date.now(),
      desc: '问卷描述',
      author: username,
      componentList: [
        {
          fe_id: nanoid(),
          type: 'QuestionInfo',
          title: '问卷信息',

          props: { title: '问卷标题', desc: '问卷描述' },
        },
      ],
    });
    return await question.save();
  }
  async update(id: string, updateData: UpdateQuestionDto, author: string) {
    return this.questionModel.updateOne({ _id: id, author }, updateData);
  }
  async delete(id: string, author: string) {
    return this.questionModel.findOneAndDelete({ _id: id, author });
  }
  async findAllList({
    keyword = '',
    page = 1,
    pageSize = 10,
    isDeleted = false,
    isStar,
    author = '',
  }) {
    const whereopt: any = { author, isDeleted };
    if (isStar !== undefined) {
      whereopt.isStar = isStar;
    }
    // const count = await this.questionModel.countDocuments(whereopt);
    if (keyword) {
      const reg = new RegExp(keyword, 'i');
      whereopt.title = { $regex: reg }; //模糊搜索
    }
    return await this.questionModel
      .find(whereopt)
      .sort({ _id: -1 }) //逆序排序
      .skip((page - 1) * pageSize) //分页
      .limit(pageSize);
  }
  async countAll({ keyword = '', author = '', isDeleted = false, isStar }) {
    const whereopt: any = { author, isDeleted };
    if (isStar !== undefined) {
      whereopt.isStar = isStar;
    }

    if (keyword) {
      const reg = new RegExp(keyword, 'i');
      whereopt.title = { $regex: reg }; //模糊搜索
    }
    const count = await this.questionModel.countDocuments(whereopt);
    return count;
  }
  async deleteMany(ids: string[], author: string): Promise<DeleteResult> {
    return this.questionModel.deleteMany({ _id: { $in: ids }, author });
  }
  async duplicate(id: string, author: string) {
    const question = await this.questionModel.findById(id);
    if (!question) {
      throw new Error('问卷不存在');
    }
    const newQuestion = new this.questionModel({
      ...question.toObject(),
      _id: new mongoose.Types.ObjectId(),
      title: question.title + '复制' + Date.now(),
      isDeleted: false,
      isPublic: false,
      isStar: false,
      componentList: question.componentList.map((item) => ({
        ...item,
        fe_id: nanoid(),
      })),
    });
    return await newQuestion.save();
  }
}
