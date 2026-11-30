import {
  IsArray,
  IsNotEmpty,
  IsUUID,
  ArrayNotEmpty,
  ArrayUnique,
} from 'class-validator';

export class CreateBorrowRequestDto {
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsUUID('all', { each: true })
  bookIds: string[];
}
