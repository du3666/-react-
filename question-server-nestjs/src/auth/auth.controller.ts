import {
  Controller,
  Post,
  Body,
  Get,
  Request,
  //   UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
// import { AuthGuard } from './auth.guard';
import { Public } from './decorators/pubilc.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Public()
  @Post('login')
  async login(@Body() body: CreateUserDto) {
    const { username, password } = body;
    return this.authService.signIn(username, password);
  }
  //   @UseGuards(AuthGuard)
  @Get('profile')
  async profile(@Request() req) {
    return req.user;
  }
}
