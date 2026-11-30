import { IsUUID, IsDateString, IsString, Matches } from 'class-validator';

export class CreateBookingDto {
  @IsUUID('all')
  spaceId: string;

  @IsDateString()
  date: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  startTime: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/)
  endTime: string;
}
