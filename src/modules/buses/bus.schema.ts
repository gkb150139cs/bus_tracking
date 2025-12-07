import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BusDocument = HydratedDocument<Bus>;

export enum BusStatus {
  ACTIVE = 'active',
  IDLE = 'idle',
  MAINTENANCE = 'maintenance',
}

export type GeoPoint = {
  type: 'Point';
  coordinates: [number, number];
};

@Schema({ timestamps: true })
export class Bus {
  @Prop({ required: true, unique: true, index: true })
  busNumber: string;

  @Prop({ required: true })
  routeName: string;

  @Prop()
  driverName?: string;

  @Prop({ type: String, enum: BusStatus, default: BusStatus.IDLE })
  status: BusStatus;

  @Prop({
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number],
    },
  })
  location?: GeoPoint;

  @Prop({ type: [String], default: [] })
  tags: string[];
}

export const BusSchema = SchemaFactory.createForClass(Bus);
BusSchema.index({ location: '2dsphere' });
BusSchema.index({ routeName: 1, status: 1 });
