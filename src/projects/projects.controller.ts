import { Controller, Get } from '@nestjs/common';
import { ProjectsService } from './projects.service.js';
@Controller('projects')
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) { }
    @Get()
    @Get('health')
    healthCheck() {
        return this.projectsService.healthCheck();
    }

}
