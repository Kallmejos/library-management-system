
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  // Public: get reviews and average rating for a book
  @Get('book/:bookId')
  findByBook(@Param('bookId') bookId: string) {
    return this.reviewsService.findByBook(bookId);
  }

  // Protected: get the logged-in user's reviews
  @UseGuards(JwtAuthGuard)
  @Get('my')
  findMyReviews(@Req() req: AuthenticatedRequest) {
    return this.reviewsService.findByUser(req.user.id);
  }

  // Protected: create a review
  @UseGuards(JwtAuthGuard)
  @Post('book/:bookId')
  create(
    @Param('bookId') bookId: string,
    @Body() dto: CreateReviewDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.reviewsService.create(bookId, req.user.id, dto);
  }

  // Protected: update your own review
  @UseGuards(JwtAuthGuard)
  @Patch(':reviewId')
  update(
    @Param('reviewId') reviewId: string,
    @Body() dto: CreateReviewDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.reviewsService.update(reviewId, req.user.id, dto);
  }

  // Protected: delete your own review
  @UseGuards(JwtAuthGuard)
  @Delete(':reviewId')
  remove(
    @Param('reviewId') reviewId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.reviewsService.remove(reviewId, req.user.id);
  }
}
