import { IsArray, ArrayNotEmpty } from 'class-validator';

export class RemoveMultipleTicketTypesDto {
  @IsArray()
  @ArrayNotEmpty()
  ids: string[];
}