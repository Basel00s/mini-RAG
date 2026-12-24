import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ProjectsModule } from './projects/projects.module.js';
import { DocumentsModule } from './documents/documents.module.js';
import { RagModule } from './rag/rag.module.js';
import { AiModule } from './ai/ai.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ProjectsModule,
    DocumentsModule,
    RagModule,
    AiModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}