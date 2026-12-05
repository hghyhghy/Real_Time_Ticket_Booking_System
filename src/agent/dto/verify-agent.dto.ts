import { IsString } from 'class-validator';

export class VerifyAgentDto{
    @IsString()
    code : string;
};