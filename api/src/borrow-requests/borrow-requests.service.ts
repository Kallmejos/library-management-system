import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';
const FINE_RATE_PER_DAY = 50;
const LOAN_PERIOD_DAYS = 14;
@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}
  async createForUser(userId: string, dto: CreateBorrowRequestDto) {
    const uniqueIds = [...new Set(dto.bookIds)];
    const books = await this.prisma.book.findMany({ where: { id: { in: uniqueIds } }, select: { id: true } });
    if (books.length !== uniqueIds.length) throw new BadRequestException('One or more books were not found.');
    const dueDate = dto.dueDate ? new Date(dto.dueDate) : new Date(Date.now() + LOAN_PERIOD_DAYS * 86400000);
    if (Number.isNaN(dueDate.getTime()) || dueDate.getTime() <= Date.now()) throw new BadRequestException('Due date must be in the future.');
    return this.prisma.$transaction(books.map(({ id }) => this.prisma.borrowRequest.create({
      data: { userId, bookId: id, dueDate }, include: { book: { include: { genre: true } } },
    })));
  }
  findAll() {
    return this.prisma.borrowRequest.findMany({ include: { user: { select: { id: true, name: true, email: true } }, book: true }, orderBy: { createdAt: 'desc' } });
  }
  findMine(userId: string) {
    return this.prisma.borrowRequest.findMany({ where: { userId }, include: { book: true }, orderBy: { createdAt: 'desc' } });
  }
  async update(id: string, dto: UpdateBorrowRequestDto) {
    const current = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!current) throw new NotFoundException('Borrow request not found.');
    if (
  dto.status === BorrowStatus.RETURNED &&
  current.status !== BorrowStatus.APPROVED &&
  current.status !== BorrowStatus.BORROWED
) {
      throw new BadRequestException('Only approved or borrowed requests can be returned.');
    }
    const returnDate = dto.status === BorrowStatus.RETURNED ? (dto.returnDate ? new Date(dto.returnDate) : new Date()) : undefined;
    if (returnDate && Number.isNaN(returnDate.getTime())) throw new BadRequestException('Invalid return date.');
    const fineAmount = returnDate ? calculateFine(current.dueDate, returnDate, FINE_RATE_PER_DAY) : current.fineAmount;
    return this.prisma.borrowRequest.update({ where: { id }, data: { status: dto.status, ...(returnDate ? { returnDate, fineAmount } : {}) }, include: { user: { select: { id: true, name: true, email: true } }, book: true } });
  }
}
