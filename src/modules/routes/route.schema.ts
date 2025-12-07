import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RouteDocument = HydratedDocument<Route>;

export type RoutePoint = {
  type: 'Point';
  coordinates: [number, number];
};

@Schema({ timestamps: true })
export class Route {
  @Prop({ required: true, unique: true, index: true })
  name: string;

  @Prop({ type: [String], default: [] })
  stops: string[];

  @Prop({
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: { type: [Number] },
  })
  center?: RoutePoint;

  @Prop({
    type: [
      {
        type: {
          type: String,
          enum: ['Point'],
          default: 'Point',
        },
        coordinates: { type: [Number] },
      },
    ],
    default: [],
  })
  path: RoutePoint[];
}

export const RouteSchema = SchemaFactory.createForClass(Route);
RouteSchema.index({ name: 1 });
