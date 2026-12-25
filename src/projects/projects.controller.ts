import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ProjectsService } from './projects.service.js';
@Controller('projects')
export class ProjectsController {
    constructor(private readonly ProjectsService: ProjectsService) { }
    @Get()
    healthCheck(): string {
        return this.ProjectsService.healthCheck();
    }

}
