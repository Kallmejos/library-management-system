import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { BookingStatus } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(userId: string, dto: CreateBookingDto) {
    if (dto.endTime <= dto.startTime) throw new BadRequestException('End time must be after start time.');
    const date = new Date(`${dto.date}T00:00:00.000Z`);
    if (Number.isNaN(date.getTime())) throw new BadRequestException('Invalid booking date.');
    const spaceName = dto.space.trim();
    const space = await this.prisma.space.upsert({ where: { name: spaceName }, update: {}, create: { name: spaceName } });
    const overlap = await this.prisma.booking.findFirst({ where: {
      spaceId: space.id, bookingDate: date, status: BookingStatus.CONFIRMED,
      startTime: { lt: dto.endTime }, endTime: { gt: dto.startTime },
    } });
    if (overlap) throw new ConflictException('This space is already booked for an overlapping time.');
    return this.prisma.booking.create({ data: { userId, spaceId: space.id, bookingDate: date, startTime: dto.startTime, endTime: dto.endTime }, include: { space: true } });
  }
  findAll() { return this.prisma.booking.findMany({ include: { user: { select: { id: true, name: true, email: true } }, space: true }, orderBy: [{ bookingDate: 'asc' }, { startTime: 'asc' }] }); }
  findMine(userId: string) { return this.prisma.booking.findMany({ where: { userId }, include: { space: true }, orderBy: [{ bookingDate: 'asc' }, { startTime: 'asc' }] }); }
}
