import { Controller, Post, Get, UploadedFile, UseInterceptors } from '@nestjs/common';
import { DocumentsService } from './documents.service.js';
import { ConfigService } from '@nestjs/config';
import { FileInterceptor } from '@nestjs/platform-express';
import {diskStorage} from 'multer';
@Controller('documents')
export class DocumentsController {
    constructor(private readonly configservice: ConfigService) { }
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
    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    uploadFile(@UploadedFile() file: Express.Multer.File) {
        console.log(file);
    }

}
