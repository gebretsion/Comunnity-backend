import { Controller, Get, Post, Body, Param, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  // Provider: Add a service
  @UseGuards(AuthGuard('jwt'))
  @Post()
  async create(@Body() createServiceDto: CreateServiceDto, @Request() req) {
    if (req.user.role !== 'provider') {
      throw new ForbiddenException('Only providers can create services');
    }
    return this.servicesService.create(createServiceDto, req.user.id);
  }

  // User: View all services
  @Get()
  async findAll() {
    return this.servicesService.findAll();
  }

  // User: View service in detail
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.servicesService.findOne(id);
  }
}