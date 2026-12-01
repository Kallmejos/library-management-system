import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { Role } from '../generated/prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingsService } from './bookings.service';
@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly service: BookingsService) {}
  @Post() create(@Req() req: { user: { id: string } }, @Body() dto: CreateBookingDto) { return this.service.create(req.user.id, dto); }
  @Get('mine') mine(@Req() req: { user: { id: string } }) { return this.service.findMine(req.user.id); }
  @Get() @UseGuards(RolesGuard) @Roles(Role.LIBRARIAN) list() { return this.service.findAll(); }
}
