import { IsArray, ArrayNotEmpty } from 'class-validator';

export class RemoveMultipleTrainTypesDto {
  @IsArray()
  @ArrayNotEmpty()
  ids: string[];
}