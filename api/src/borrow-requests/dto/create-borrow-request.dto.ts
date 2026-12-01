import { ArrayMinSize, IsArray, IsDateString, IsOptional, IsUUID } from 'class-validator';
export class CreateBorrowRequestDto {
  @IsArray() @ArrayMinSize(1) @IsUUID('4', { each: true })
  bookIds!: string[];
  @IsOptional() @IsDateString()
  dueDate?: string;
}
