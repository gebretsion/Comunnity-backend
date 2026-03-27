import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Request, RequestDocument } from './schemas/request.schema';
import { Model } from 'mongoose';
import { CreateRequestDto } from './dto/create-request.dto';

@Injectable()
export class RequestsService {
  constructor(@InjectModel(Request.name) private model: Model<RequestDocument>) {}

  async create(dto: CreateRequestDto, userId: string) {
    return this.model.create({
      ...dto,
      userId,
    });
  }

  async findAllForUser(userId: string) {
    return this.model.find({ userId });
  }
}