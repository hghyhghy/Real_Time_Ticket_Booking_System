
import { IsString, IsOptional, IsBoolean, IsEnum, MaxLength } from 'class-validator';

import { TicketStatus } from '../../generated/prisma/client.js';

export class UpdateTicketStatusDto {

    @IsOptional()
    @IsEnum(TicketStatus)
    code?: TicketStatus;

    @IsOptional()
    @IsString()
    @MaxLength(100)
    name?: string;

    @IsOptional()
    @IsString()
    @MaxLength(500)
    description?: string;

    @IsOptional()
    @IsBoolean()
    is_active?: boolean;
}
