import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, PipelineStage } from 'mongoose';
import { CreateBusDto } from './dto/create-bus.dto';
import { FindNearbyBusesDto } from './dto/find-nearby.dto';
import { UpdateBusLocationDto } from './dto/update-location.dto';
import { Bus, BusDocument, BusStatus, GeoPoint } from './bus.schema';

@Injectable()
export class BusesService {
  constructor(@InjectModel(Bus.name) private readonly busModel: Model<BusDocument>) {}

  async create(payload: CreateBusDto) {
    const exists = await this.busModel.exists({ busNumber: payload.busNumber });
    if (exists) {
      throw new ConflictException('Bus number already exists');
    }

    const bus = await this.busModel.create({
      ...payload,
      location: payload.location ? this.toPoint(payload.location.longitude, payload.location.latitude) : undefined,
    });

    return bus;
  }

  async findAll(filters: { route?: string; status?: BusStatus } = {}) {
    const query: FilterQuery<BusDocument> = {};
    if (filters.route) {
      query.routeName = filters.route;
    }
    if (filters.status) {
      query.status = filters.status;
    }
    return this.busModel.find(query).sort({ updatedAt: -1 }).exec();
  }

  async findNearby(params: FindNearbyBusesDto) {
    const { latitude, longitude, radius = 1500, status } = params;
    if (latitude === undefined || longitude === undefined) {
      throw new BadRequestException('Latitude and longitude are required for nearby search');
    }

    const pipeline: PipelineStage[] = [
      {
        $geoNear: {
          near: this.toPoint(longitude, latitude),
          distanceField: 'distance',
          maxDistance: radius,
          spherical: true,
        },
      },
    ];

    if (status) {
      pipeline.push({ $match: { status } });
    }

    pipeline.push({
      $project: {
        busNumber: 1,
        routeName: 1,
        driverName: 1,
        status: 1,
        location: 1,
        distance: 1,
      },
    });

    return this.busModel.aggregate(pipeline).exec();
  }

  async updateLocation(id: string, payload: UpdateBusLocationDto) {
    const updated = await this.busModel
      .findByIdAndUpdate(
        id,
        {
          location: this.toPoint(payload.location.longitude, payload.location.latitude),
          status: payload.status,
        },
        { new: true },
      )
      .exec();

    if (!updated) {
      throw new NotFoundException('Bus not found');
    }

    return updated;
  }

  private toPoint(longitude: number, latitude: number): GeoPoint {
    return {
      type: 'Point',
      coordinates: [longitude, latitude],
    };
  }
}
