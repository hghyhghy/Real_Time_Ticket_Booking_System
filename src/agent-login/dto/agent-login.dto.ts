import { IsString,IsEmail } from "class-validator";
export class AgentLoginDto{

    @IsEmail()
    email : string;

    @IsString()
    code  : string
}