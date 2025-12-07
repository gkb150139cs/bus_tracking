import { Body, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateRouteDto } from './dto/create-route.dto';
import { RoutesService } from './routes.service';

@ApiBearerAuth()
@ApiTags('routes')
@UseGuards(JwtAuthGuard)
@Controller('routes')
export class RoutesController {
  constructor(private readonly routesService: RoutesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new route record' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Route created' })
  async create(@Body() payload: CreateRouteDto) {
    return this.routesService.create(payload);
  }

  @Get()
  @ApiOperation({ summary: 'List saved routes' })
  async findAll() {
    return this.routesService.findAll();
  }
}
