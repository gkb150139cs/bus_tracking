import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('system')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Base health and metadata endpoint' })
  @ApiResponse({ status: 200, description: 'API status payload' })
  getStatus() {
    return this.appService.getStatus();
  }
}
