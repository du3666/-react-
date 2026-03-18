import {
  Controller,
  Get,
  Post,
  Delete,
  Query,
  Param,
  Patch,
  Body,
  // HttpException,
  // HttpStatus,
  Request,
} from '@nestjs/common';
import { UpdateQuestionDto } from './dto/dto';
import { QuestionService } from './question.service';
import { DeleteResult } from 'mongoose';
import { Public } from 'src/auth/decorators/pubilc.decorator';

@Controller('question')
export class QuestionController {
  constructor(private readonly questionService: QuestionService) {}
  @Get()
  async findAll(
    @Query('keyword') keyword: string,
    @Query('page') page: number,
    @Query('pageSize') pageSize: number,
    @Query('isDeleted') isDeleted: boolean,
    @Query('isStar') isStar: boolean,
    @Request() req,
  ) {
    const { username } = req.user;
    const list = await this.questionService.findAllList({
      keyword,
      page,
      pageSize,
      isDeleted,
      isStar,
      author: username,
    });
    const count = await this.questionService.countAll({
      keyword,
      author: username,
      isDeleted,
      isStar,
    });

    return {
      list,
      count,
    };
  }
  // @Get('test')
  // getTest(): string {
  //   throw new HttpException('获取数据失败', HttpStatus.BAD_REQUEST);
  // }
  @Post()
  create(@Request() req) {
    const { username } = req.user;
    return this.questionService.create(username);
  }
  @Public()
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.questionService.findOne(id);
  }

  @Delete(':id')
  delete(@Param('id') id: string, @Request() req) {
    const { username } = req.user;
    return this.questionService.delete(id, username);
  }
  @Patch(':id')
  patch(
    @Param('id') id: string,
    @Body() QuestionDto: UpdateQuestionDto,
    @Request() req,
  ) {
    const { username } = req.user;
    return this.questionService.update(id, QuestionDto, username);
  }
  @Delete()
  async deleteMany(@Request() req, @Body() body): Promise<DeleteResult> {
    const { username } = req.user;
    const { ids = [] } = body;
    return this.questionService.deleteMany(ids, username);
  }
  @Post('duplicate/:id')
  copy(@Request() req, @Param('id') id: string) {
    const { username } = req.user;

    return this.questionService.duplicate(id, username);
  }
}
