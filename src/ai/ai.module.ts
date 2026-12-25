import { Module } from '@nestjs/common';
import { AiService } from './ai.service.js';

@Module({
  controllers: [],
  providers: [AiService]
})
export class AiModule {}
