import { PartialType } from "@nestjs/mapped-types";
import { CreateTrainTypeDto } from "./create-train-type.dto.js";



export class UpdateTrainTypeDto extends PartialType (
    CreateTrainTypeDto ,
){}