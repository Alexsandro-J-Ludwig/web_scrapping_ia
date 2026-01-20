import { IsAlpha, IsNotEmpty, IsString } from "class-validator"

export class PromptDTO {
    @IsNotEmpty()
    @IsString()
    @IsAlpha()
    elemento: string;

    @IsNotEmpty()
    @IsString()
    @IsAlpha()
    idioma: string;
}