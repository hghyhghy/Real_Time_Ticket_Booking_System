import { IsString,IsBoolean,IsOptional } from "class-validator";

export class CreateTrainTypeDto {

    @IsString()
    code: string;

    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    series_prefix?: string;

    @IsOptional()
    @IsBoolean()
    is_superfast?: boolean;

    @IsOptional()
    @IsBoolean()
    is_fully_ac?: boolean;

    @IsOptional()
    @IsBoolean()
    is_reserved?: boolean;

    @IsOptional()
    @IsBoolean()
    dynamic_pricing?: boolean;

}

