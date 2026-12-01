import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { Role } from '../generated/prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowRequestsService } from './borrow-requests.service';
@Controller('borrow-requests')
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
  constructor(private readonly service: BorrowRequestsService) {}
  @Post() create(@Req() req: { user: { id: string } }, @Body() dto: CreateBorrowRequestDto) { return this.service.createForUser(req.user.id, dto); }
  @Get('mine') mine(@Req() req: { user: { id: string } }) { return this.service.findMine(req.user.id); }
  @Get() @UseGuards(RolesGuard) @Roles(Role.LIBRARIAN) list() { return this.service.findAll(); }
  @Patch(':id') @UseGuards(RolesGuard) @Roles(Role.LIBRARIAN) update(@Param('id') id: string, @Body() dto: UpdateBorrowRequestDto) { return this.service.update(id, dto); }
}
