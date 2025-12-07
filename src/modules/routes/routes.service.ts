import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { LocationDto } from '../buses/dto/location.dto';
import { CreateRouteDto } from './dto/create-route.dto';
import { Route, RouteDocument, RoutePoint } from './route.schema';

@Injectable()
export class RoutesService {
  constructor(@InjectModel(Route.name) private readonly routeModel: Model<RouteDocument>) {}

  async create(payload: CreateRouteDto) {
    const doc = {
      ...payload,
      center: payload.path?.[0] ? this.toPoint(payload.path[0]) : undefined,
      path: payload.path?.map((point) => this.toPoint(point)) ?? [],
    };

    return this.routeModel.create(doc);
  }

  async findAll() {
    return this.routeModel.find().sort({ name: 1 }).exec();
  }

  private toPoint(location: LocationDto): RoutePoint {
    return {
      type: 'Point',
      coordinates: [location.longitude, location.latitude],
    };
  }
}
