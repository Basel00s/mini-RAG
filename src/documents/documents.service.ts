import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DocumentsService {
    constructor(private readonly configService: ConfigService) {}

    healthCheck(): string {
        return 'Documents service is running!';
    }

    info(): string {
        const appName = this.configService.get<string>('APP_NAME');
        const appVersion = this.configService.get<string>('APP_VERSION');
        return `Application Name: ${appName}, Version: ${appVersion}`;
    }

    uploadFile(file: Express.Multer.File) {
        return {
            message: 'File uploaded successfully',
            filename: file.filename,
            originalname: file.originalname,
            mimetype: file.mimetype,
            size: file.size,
        };
    }
}
