import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsOptional, IsString, ValidateNested } from 'class-validator';
import { BusStatus } from '../bus.schema';
import { LocationDto } from './location.dto';

export class CreateBusDto {
  @ApiProperty({ example: 'BUS-102' })
  @IsString()
  busNumber: string;

  @ApiProperty({ example: 'Downtown Loop' })
  @IsString()
  routeName: string;

  @ApiPropertyOptional({ example: 'Amair Singh' })
  @IsOptional()
  @IsString()
  driverName?: string;

  @ApiPropertyOptional({ enum: BusStatus, example: BusStatus.ACTIVE })
  @IsOptional()
  @IsEnum(BusStatus)
  status?: BusStatus;

  @ApiPropertyOptional({ type: [String], example: ['electric', 'night'] })
  @IsOptional()
  @IsArray()
  tags?: string[];

  @ApiPropertyOptional({ type: LocationDto })
  @IsOptional()
  @ValidateNested()
  @Type(() => LocationDto)
  location?: LocationDto;
}
