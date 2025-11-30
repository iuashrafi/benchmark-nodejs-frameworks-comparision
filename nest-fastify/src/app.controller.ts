import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('ping')
  ping() {
    return 'pong';
  }

  @Post('echo')
  echo(@Body() body: any) {
    return body;
  }
}
