import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AnswerDocument = HydratedDocument<Answer>;

@Schema({ timestamps: true }) // 自动添加 createdAt 和 updatedAt 字段
export class Answer {
  @Prop({ required: true })
  questionId: string; //对应问卷的_Id

  @Prop()
  answerList: {
    componentFeId: string; //对应组件的fe_id
    value: string;
  }[]; // 回答列表，每个元素为一个回答
}

export const AnswerSchema = SchemaFactory.createForClass(Answer);
