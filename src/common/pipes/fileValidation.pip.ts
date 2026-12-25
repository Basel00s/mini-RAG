
import { PipeTransform, Injectable, ArgumentMetadata,BadRequestException,PayloadTooLargeException } from '@nestjs/common';

@Injectable()
export class FileSizeValidationPipe implements PipeTransform {
    transform(value:  Express.Multer.File) {
        const maxSize = 100 * 1024 * 1024;
        if (!value) {
            throw new BadRequestException('File is required')
        }
        if (value .size > maxSize) {
            throw new PayloadTooLargeException('File exceeds 100 MB limit')
            
        }
        else{return value}
    }
}
@Injectable()
export class FileTypeValidationPipe implements PipeTransform {
    transform(value: Express.Multer.File, metadata: ArgumentMetadata) {
        const allowedTypes = ['text/plain','application/pdf', 'image/jpeg', 'image/png'];
        if (!value) {
            throw new BadRequestException('File is required');
        }
        if (!allowedTypes.includes(value.mimetype)) {
            throw new BadRequestException('Invalid file type. Only JPEG, PNG,text, and PDF files are allowed.');
        }
        return value;
    }
}
