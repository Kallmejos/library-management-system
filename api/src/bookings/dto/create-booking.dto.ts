import { IsDateString, IsString, Matches, MinLength, MaxLength } from 'class-validator';
export class CreateBookingDto {
  @IsString() @MinLength(2) @MaxLength(100) space!: string;
  @IsDateString() date!: string;
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/) startTime!: string;
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/) endTime!: string;
}
