import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsLatitude, IsLongitude, IsNumber, IsOptional, Min } from 'class-validator';
import { BusStatus } from '../bus.schema';

export class FindNearbyBusesDto {
  @ApiPropertyOptional({ example: 23.2599 })
  @IsLatitude()
  @Type(() => Number)
  latitude?: number;

  @ApiPropertyOptional({ example: 77.4126 })
  @IsLongitude()
  @Type(() => Number)
  longitude?: number;

  @ApiPropertyOptional({ example: 1500 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(50)
  radius?: number;

  @ApiPropertyOptional({ enum: BusStatus })
  @IsOptional()
  @IsEnum(BusStatus)
  status?: BusStatus;
}
