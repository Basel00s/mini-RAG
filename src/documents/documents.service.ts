import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ProcessDocumentDto } from './dtos/process-document.dto.js';
import { join,extname } from 'path';
import { existsSync } from 'fs';
import { TextLoader } from '@langchain/classic/document_loaders/fs/text';
@Injectable()
export class DocumentsService {
    constructor(private readonly configService: ConfigService) { }

    healthCheck() {
        return { status: 'ok', service: 'documents' };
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
    processDocument(projectId: string, processDocumentDto: ProcessDocumentDto) {
        const fileName = processDocumentDto.filename.toLowerCase();
        const filePath = join(process.cwd(), 'uploads', projectId, fileName);
        if (!existsSync(filePath)) {
            throw new NotFoundException(`File not found: ${fileName}`)
        }
        return {
            projectId,
            fileName: processDocumentDto.filename.toLowerCase(),
            chunk_size: processDocumentDto.chunk_size,
            over_lap: processDocumentDto.over_lap,
            do_reset: processDocumentDto.do_reset
        }
    }
    getFileExtension(projectId: string,processDocumentDto: ProcessDocumentDto) {
        const fileName = processDocumentDto.filename.toLowerCase();
        const filePath = join(process.cwd(), 'uploads', projectId, fileName);
        const fileExt = extname(filePath)
        return{
            fileExt
        }
    }
    async loadText(filePath:string){
        const loader = new TextLoader(filePath);
        const docs = await loader.load();
        const pageContent = docs[0].pageContent
        const  metadata = docs[0].metadata
        const id = docs[0].id
        return { docs,pageContent, metadata, id };
    }
    
}

