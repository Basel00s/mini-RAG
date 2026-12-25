import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class ProjectsService {
    constructor(private readonly configService: ConfigService) {}
    
        healthCheck(): string {
            return 'Project service is running!';
        }
}
