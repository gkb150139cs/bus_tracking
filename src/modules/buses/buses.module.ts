import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module';
import { Bus, BusSchema } from './bus.schema';
import { BusesController } from './buses.controller';
import { BusesService } from './buses.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Bus.name, schema: BusSchema }]), AuthModule],
  controllers: [BusesController],
  providers: [BusesService],
})
export class BusesModule {}
