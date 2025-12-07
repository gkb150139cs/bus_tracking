import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsNotEmpty, ValidateNested } from 'class-validator';
import { BusStatus } from '../bus.schema';
import { LocationDto } from './location.dto';

export class UpdateBusLocationDto {
  @ApiProperty({ type: LocationDto })
  @ValidateNested()
  @Type(() => LocationDto)
  location: LocationDto;

  @ApiProperty({ enum: BusStatus, example: BusStatus.ACTIVE })
  @IsEnum(BusStatus)
  status: BusStatus;

  @ApiProperty({ example: 'Updated location after shift change' })
  @IsNotEmpty()
  comment: string;
}
