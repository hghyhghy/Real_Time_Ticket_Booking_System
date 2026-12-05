import { PartialType } from "@nestjs/mapped-types";
import { CreateTicketTypeDto } from "./create-ticket-type.dto.js";

export class UpdateTicketTypeDto extends PartialType (
    CreateTicketTypeDto,
){}