import { IsString,IsOptional,IsBoolean } from "class-validator";

export class CreateTicketTypeDto {

    @IsString()
    code: string;

    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsBoolean()
    is_ac: boolean;
}