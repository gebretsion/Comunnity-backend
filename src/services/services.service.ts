import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Service, ServiceDocument } from './schemas/service.schema';
import { Model } from 'mongoose';
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
  constructor(@InjectModel(Service.name) private model: Model<ServiceDocument>) {}

  async create(dto: CreateServiceDto, providerId: string) {
    return this.model.create({
      ...dto,
      providerId,
    });
  }

  async findAll() {
    return this.model.find();
  }

  async findOne(id: string) {
    return this.model.findById(id);
  }
}