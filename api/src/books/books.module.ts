import { Module } from '@nestjs/common';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';
import { RolesGuard } from '../auth/roles.guard';

@Module({ controllers: [BooksController], providers: [BooksService, RolesGuard] })
export class BooksModule {}
