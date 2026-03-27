import { Controller, Get } from '@nestjs/common';

@Controller('admin')
export class AdminController {
  @Get('dashboard')
  dashboard() {
    return 'Admin dashboard';
  }
}
