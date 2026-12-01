import { Module } from '@nestjs/common';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';
import { RolesGuard } from '../auth/roles.guard';
@Module({ controllers: [BookingsController], providers: [BookingsService, RolesGuard] })
export class BookingsModule {}
