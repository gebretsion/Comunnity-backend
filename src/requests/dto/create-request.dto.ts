import { IsString, IsNotEmpty } from 'class-validator';

// Data Transfer Object for creating a request
export class CreateRequestDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;
}