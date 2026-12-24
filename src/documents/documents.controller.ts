import { Controller,Post,Get} from '@nestjs/common';
import { DocumentsService } from './documents.service.js';
import {ConfigService} from '@nestjs/config';
@Controller('documents')
export class DocumentsController {
    constructor(private readonly configservice:ConfigService ) {}
    @Get()
    healthCheck(): string {
        return 'Documents service is running!';
    }
    @Get('info')
    info(): string {
        const appName = this.configservice.get<string>('APP_NAME');
        const appVersion = this.configservice.get<string>('APP_VERSION');
        return `Application Name: ${appName}, Version: ${appVersion}`;
    }
}
