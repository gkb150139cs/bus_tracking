import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsNotEmpty, IsOptional, ValidateNested } from 'class-validator';
import { LocationDto } from '../../buses/dto/location.dto';

export class CreateRouteDto {
  @ApiProperty({ example: 'Silver Line' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ type: [String], example: ['Depot', 'Airport', 'Downtown'] })
  @IsArray()
  stops: string[];

  @ApiPropertyOptional({ type: [LocationDto] })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => LocationDto)
  path?: LocationDto[];
}
