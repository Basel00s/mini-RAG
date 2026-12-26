import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ProcessDocumentDto } from './dtos/process-document.dto.js';
import { join, extname } from 'path';
import { existsSync } from 'fs';
import { TextLoader } from '@langchain/classic/document_loaders/fs/text';
import { readFile } from 'node:fs/promises';
import { PDFParse } from 'pdf-parse';
import { Document } from '@langchain/core/documents';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';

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
    async processDocument(projectId: string, processDocumentDto: ProcessDocumentDto) {
        const fileName = processDocumentDto.filename.toLowerCase();
        const filePath = join(process.cwd(), 'uploads', projectId, fileName);
        const chunk_size = processDocumentDto.chunk_size
        const chunk_over_lap = processDocumentDto.over_lap
        if (!existsSync(filePath)) {
            throw new NotFoundException(`File not found: ${fileName}`)
        }
        const exe =this.getFileExtension(projectId,processDocumentDto)
        if(exe.fileExt ===".pdf"){
            const docs = await this.loadPdf(filePath)
            return await this.splitDocuments(docs,chunk_size,chunk_over_lap)
        }
        else{
            const { docs } = await this.loadText(filePath)
            return await this.splitDocuments(docs,chunk_size,chunk_over_lap)
        }
        // return {
        //     projectId,
        //     fileName: processDocumentDto.filename.toLowerCase(),
        //     chunk_size: processDocumentDto.chunk_size,
        //     over_lap: processDocumentDto.over_lap,
        //     do_reset: processDocumentDto.do_reset
        // }
    }
    getFileExtension(projectId: string, processDocumentDto: ProcessDocumentDto) {
        const fileName = processDocumentDto.filename.toLowerCase();
        const filePath = join(process.cwd(), 'uploads', projectId, fileName);
        const fileExt = extname(filePath)
        return {
            fileExt
        }
    }
    async loadText(filePath: string) {
        const loader = new TextLoader(filePath);
        const docs = await loader.load();
        return { docs };
    }
    async loadPdf(filePath: string) {
        const rawBinaryData = await readFile(filePath);
        const parser = new PDFParse({ data: new Uint8Array(rawBinaryData) });
        try {
            const { pages } = await parser.getText();
            return pages.map(
                (page) =>
                    new Document({
                        pageContent: page.text,
                        metadata: { source: filePath, page: page.num },
                    }),
            );
        } finally {
            await parser.destroy();
        }
    }
    async splitDocuments(docs: Document[],chunk_size:any,chunk_over_lap:any) {
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: chunk_size,
            chunkOverlap: chunk_over_lap
        }
        )
        return splitter.splitDocuments(docs);
    }

}

