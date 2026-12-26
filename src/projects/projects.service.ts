import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class ProjectsService {
    constructor(private readonly configService: ConfigService) {}
    
        healthCheck() {
            return { status: 'ok', service: 'projects' };
        }
}
