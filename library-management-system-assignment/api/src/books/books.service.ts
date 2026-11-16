import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: { genreId?: string; search?: string; page?: string; limit?: string }) {
    const page = Math.max(1, Number.parseInt(query.page ?? '1', 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(query.limit ?? '10', 10) || 10));
    const where: Prisma.BookWhereInput = {};

    if (query.genreId) where.genreId = query.genreId;
    if (query.search?.trim()) {
      const term = query.search.trim();
      where.OR = [
        { title: { contains: term, mode: 'insensitive' } },
        { author: { contains: term, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await this.prisma.$transaction([
      this.prisma.book.findMany({
        where,
        include: { genre: true },
        orderBy: { title: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.book.count({ where }),
    ]);

    return { data: items, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async findOne(id: string) {
    const book = await this.prisma.book.findUnique({ where: { id }, include: { genre: true } });
    if (!book) throw new NotFoundException(`Book ${id} was not found.`);
    return book;
  }

  async create(dto: CreateBookDto) {
    return this.prisma.book.create({ data: dto, include: { genre: true } });
  }

  async update(id: string, dto: UpdateBookDto) {
    await this.ensureExists(id);
    return this.prisma.book.update({ where: { id }, data: dto, include: { genre: true } });
  }

  async remove(id: string) {
    await this.ensureExists(id);
    return this.prisma.book.delete({ where: { id } });
  }

  private async ensureExists(id: string) {
    if (!(await this.prisma.book.findUnique({ where: { id }, select: { id: true } }))) {
      throw new NotFoundException(`Book ${id} was not found.`);
    }
  }
}
