import { IsLatitude, IsLongitude, IsNumber } from 'class-validator';

export class LocationDto {
  @IsNumber()
  @IsLatitude()
  latitude: number;

  @IsNumber()
  @IsLongitude()
  longitude: number;
}
