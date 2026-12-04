import { IsBoolean, IsInt, IsOptional, IsPositive, IsString, Matches, Min } from "class-validator"

export class CreateRendorsegDto {
    
    @IsString()
    @Matches(/^[A-Z]{2}-[A-Z]{2}-[0-9]{3}$/gm, {message: "Érvénytelen formátum, az elvárt AA-BB-123"})
    licencePlate: string
    
    @IsInt()
    @IsPositive()
    speed: number

    @IsInt()
    @Min(0)
    fine: number
    
    @IsBoolean()
    @IsOptional()
    active?: boolean
}
