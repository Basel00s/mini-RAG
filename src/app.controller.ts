import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller('base')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getWelcomeMessage(): { message: string } {
    return { message: this.appService.getWelcomeMessage() };
  }
}
