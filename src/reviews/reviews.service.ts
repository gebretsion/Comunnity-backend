import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Review, ReviewDocument } from './schemas/review.schema';
import { Model } from 'mongoose';

@Injectable()
export class ReviewsService {
  constructor(@InjectModel(Review.name) private model: Model<ReviewDocument>) {}

  create(data: any) {
    return this.model.create(data);
  }

  findByProvider(providerId: string) {
    return this.model.find({ providerId });
  }
}
