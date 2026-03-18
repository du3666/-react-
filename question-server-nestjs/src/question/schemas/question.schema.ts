import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type QuestionDocument = HydratedDocument<Question>;

@Schema({ timestamps: true })
export class Question {
  @Prop({ required: true })
  title: string;

  @Prop()
  desc: string;

  @Prop()
  js: string;

  @Prop()
  css: string;

  @Prop({ default: false })
  isPublished: boolean;

  @Prop({ default: false })
  isStar: boolean;

  @Prop({ default: false })
  isDeleted: boolean;

  @Prop({ required: true })
  author: string;

  @Prop()
  componentList: {
    fe_id: string; //前端生成的组件Id
    type: string; //组件类型
    title: string; //组件标题
    isHidden: boolean; //是否隐藏
    isLocked: boolean; //是否锁定
    props: object; //组件属性
  }[];
}

export const QuestionSchema = SchemaFactory.createForClass(Question);
