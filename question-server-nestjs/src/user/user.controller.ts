import {
  Controller,
  Post,
  Body,
  HttpException,
  HttpStatus,
  Get,
  Redirect,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { Public } from 'src/auth/decorators/pubilc.decorator';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  //用户注册
  @Public()
  @Post('register')
  async register(@Body() userData: CreateUserDto): Promise<UserDocument> {
    try {
      return await this.userService.create(userData);
    } catch (error) {
      throw new HttpException('注册失败', HttpStatus.BAD_REQUEST);
    }
  }
  @Get('info')
  @Redirect('/api/auth/profile', HttpStatus.FOUND)
  async info() {
    return;
  }
  //用户登录
  @Public()
  @Post('login')
  @Redirect('/api/auth/login', HttpStatus.TEMPORARY_REDIRECT)
  async login() {
    return;
  }
}
