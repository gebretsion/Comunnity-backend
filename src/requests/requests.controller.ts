import { Controller, Post, Get, Body, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { RequestsService } from './requests.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('requests')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  // User: Ask a request
  @UseGuards(AuthGuard('jwt'))
  @Post()
  async create(@Body() createRequestDto: CreateRequestDto, @Request() req) {
    // Ensure only users can create requests (optional logic depending on your needs)
    if (req.user.role !== 'user') {
       throw new ForbiddenException('Only users can post requests');
    }
    return this.requestsService.create(createRequestDto, req.user.id);
  }

  // User: View their own requests
  @UseGuards(AuthGuard('jwt'))
  @Get('my-requests')
  async findMyRequests(@Request() req) {
    return this.requestsService.findAllForUser(req.user.id);
  }
}