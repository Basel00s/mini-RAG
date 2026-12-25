import { Injectable } from '@nestjs/common';

@Injectable()
export class RagService {
    healthCheck() {
        return { status: 'ok', service: 'rag' };
    }
}
