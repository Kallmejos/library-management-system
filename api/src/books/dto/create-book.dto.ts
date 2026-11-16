import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Max, MaxLength, Min } from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  author!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  isbn!: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  totalCopies!: number;

  @IsUUID()
  genreId!: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(3000)
  publishedYear?: number;
}
