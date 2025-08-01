import { IsArray, IsEnum, IsNumber, IsOptional, IsString } from "class-validator";

export class SearchProductDto{
    @IsOptional()
    @IsString()
    handle?: string;

    @IsOptional()
    @IsString()
    name?: string;

    @IsOptional()
    @IsString()
    category?: string;
    
    @IsOptional()
    @IsString()
    brand?: string;


    @IsOptional()
    @IsNumber()
    ratingMax?: number;


    @IsOptional()
    @IsNumber()
    ratingMin?: number;


    @IsOptional()
    @IsNumber()
    priceMax?: number;


    @IsOptional()
    @IsNumber()
    priceMin?: number;


    @IsOptional()
    @IsEnum(['AND','OR'])
    optionType?: 'AND' | 'OR';

    @IsOptional()
    @IsArray()
    variantOptions?: string[];

    @IsOptional()
    @IsNumber()
    page?:number

    @IsOptional()
    @IsNumber()
    limit?:number
}