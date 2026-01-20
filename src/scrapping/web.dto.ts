import { IsAlpha, IsNotEmpty, IsString } from "class-validator"

export class PromptDTO {
    @IsNotEmpty()
    @IsString()
    @IsAlpha()
    produto: string;

    @IsNotEmpty()
    @IsString()
    @IsAlpha()
    idioma: string;

    @IsNotEmpty()
    @IsString()
    @IsAlpha()
    pais: string
}