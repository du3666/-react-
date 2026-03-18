import { Controller, Post, Body } from '@nestjs/common';
import { AnswerService } from './answer.service';
import { Public } from 'src/auth/decorators/pubilc.decorator';

@Controller('answer')
export class AnswerController {
  constructor(private readonly answerService: AnswerService) {}
  @Public()
  @Post()
  create(@Body() answerInfo) {
    return this.answerService.create(answerInfo);
  }
}
