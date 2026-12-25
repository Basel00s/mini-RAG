import { Controller, Get } from '@nestjs/common';
import { RagService } from './rag.service.js';

@Controller('rag')
export class RagController {
    constructor(private readonly ragService: RagService) {}

    @Get()
    @Get('health')
    healthCheck() {
        return this.ragService.healthCheck();
    }
}
