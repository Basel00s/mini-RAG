import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  getWelcomeMessage(): string {
    const appName = this.configService.get<string>('APP_NAME');
    const appVersion = this.configService.get<string>('APP_VERSION');
    return `Welcome to ${appName} version ${appVersion}!`;
  }
}
