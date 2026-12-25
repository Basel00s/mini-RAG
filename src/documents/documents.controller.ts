import { Controller, Post, Get, UploadedFile, UseInterceptors } from '@nestjs/common';
import { DocumentsService } from './documents.service.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { FileSizeValidationPipe,FileTypeValidationPipe } from '../common/pipes/fileValidation.pip.js';
import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
@Controller('documents')
export class DocumentsController {
    constructor(private readonly documentsService: DocumentsService) { }

    @Get()
    healthCheck(): string {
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
                destination:(_req, _file, cb) =>{
                    cb(null, `./uploads/${_req.params.projectId}`);
                },
                filename: (_req, file, cb) => {
                    const ext = extname(file.originalname).toLowerCase();
                    cb(null, `${randomUUID()}${ext}`);
                },
            }),
        }),
    )
    uploadFile(@UploadedFile(new FileSizeValidationPipe(),new FileTypeValidationPipe()) file: Express.Multer.File) {
        return this.documentsService.uploadFile(file);
    }

}
