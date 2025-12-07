import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BusesService } from './buses.service';
import { CreateBusDto } from './dto/create-bus.dto';
import { FindNearbyBusesDto } from './dto/find-nearby.dto';
import { UpdateBusLocationDto } from './dto/update-location.dto';
import { BusStatus } from './bus.schema';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiBearerAuth()
@ApiTags('buses')
@Controller('buses')
@UseGuards(JwtAuthGuard)
export class BusesController {
  constructor(private readonly busesService: BusesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new bus' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Bus created' })
  async create(@Body() payload: CreateBusDto) {
    return this.busesService.create(payload);
  }

  @Get()
  @ApiOperation({ summary: 'List buses with optional filters' })
  @ApiQuery({ name: 'route', required: false })
  @ApiQuery({ name: 'status', required: false, enum: BusStatus })
  async findAll(
    @Query('route') route?: string,
    @Query('status') status?: BusStatus,
  ) {
    return this.busesService.findAll({ route, status });
  }

  @Patch(':id/location')
  @ApiOperation({ summary: 'Update bus location and status' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Location updated' })
  async updateLocation(@Param('id') id: string, @Body() payload: UpdateBusLocationDto) {
    return this.busesService.updateLocation(id, payload);
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Find nearby buses with status filter' })
  async findNearby(@Query() query: FindNearbyBusesDto) {
    return this.busesService.findNearby(query);
  }
}
