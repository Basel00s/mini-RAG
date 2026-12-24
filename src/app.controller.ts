import { Controller, Get, Post, UseInterceptors,UploadedFile } from '@nestjs/common';
import { AppService } from './app.service.js';
import { FileInterceptor } from '@nestjs/platform-express';
@Controller('base')
export class AppController {
  constructor(private readonly appService: AppService) { }



  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    console.log(file);
  }

}
