import { Controller, Post, Get, UploadedFile, UseInterceptors, Body, Param } from '@nestjs/common';
import { DocumentsService } from './documents.service.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { FileSizeValidationPipe, FileTypeValidationPipe } from '../common/pipes/fileValidation.pip.js';
import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import { mkdirSync } from 'node:fs';
import { ProcessDocumentDto } from './dtos/process-document.dto.js';
import { join } from 'path';
@Controller('documents')
export class DocumentsController {
    constructor(private readonly documentsService: DocumentsService) { }
    @Get()
    @Get('health')
    healthCheck() {
        return this.documentsService.healthCheck();
    }
    @Get('info')
    info(): string {
        return this.documentsService.info();
    }
    @Post('upload/:projectId')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: (_req, _file, cb) => {
                    const uploadPath = `./uploads/${_req.params.projectId}`;
                    mkdirSync(uploadPath, { recursive: true });
                    cb(null, `./uploads/${_req.params.projectId}`);
                },
                filename: (_req, file, cb) => {
                    const ext = extname(file.originalname).toLowerCase();
                    cb(null, `${randomUUID()}${ext}`);
                },
            }),
        }),
    )
    uploadFile(@UploadedFile(new FileSizeValidationPipe(), new FileTypeValidationPipe()) file: Express.Multer.File) {
        return this.documentsService.uploadFile(file);
    }
    @Post('process/:projectId')
    processDocument(
        @Param('projectId') projectId: string,
        @Body() processDocumentDto: ProcessDocumentDto,
    ) {
        return this.documentsService.processDocument(projectId, processDocumentDto);
    }
    @Post('extension/:projectId')
    getFileExtension(
        @Param('projectId') projectId: string,
        @Body() processDocumentDto: ProcessDocumentDto,
    ) {
        return this.documentsService.getFileExtension(projectId, processDocumentDto)
    }
    @Post('load-text/:projectId')
    loadText(
        @Param('projectId') projectId: string,
        @Body() processDocumentDto: ProcessDocumentDto,
    ) {
        const fileName = processDocumentDto.filename.toLowerCase();
        const filePath = join(process.cwd(), 'uploads', projectId, fileName);
        return this.documentsService.loadText(filePath);
    }
    @Post('load-pdf/:projectId')
    loadPdf(
        @Param('projectId') projectId: string,
        @Body() processDocumentDto: ProcessDocumentDto,
    ) {
        const fileName = processDocumentDto.filename.toLowerCase();
        const filePath = join(process.cwd(), 'uploads', projectId, fileName);
        return this.documentsService.loadPdf(filePath);
    }
}
