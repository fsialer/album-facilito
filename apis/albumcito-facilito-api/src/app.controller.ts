import {
  Controller,
  Get,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service.js';

@ApiTags('api')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Welcome message', description: 'Returns a welcome message to confirm the API is running.' })
  @ApiResponse({ status: 200, description: 'Welcome message', type: String })
  getHello(): string {
    return this.appService.getHello();
  }
}
