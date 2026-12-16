import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsBoolean,
  IsDateString,
  Min,
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

import { Type, Transform } from 'class-transformer';

function IsNegotiableOrNonNegativeNumber(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isNegotiableOrNonNegativeNumber',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: any) {
          if (value === 'Negotiable') return true;
          return typeof value === 'number' && !Number.isNaN(value) && value >= 0;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} must be a non-negative number or "Negotiable"`;
        },
      },
    });
  };
}

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  category: string;

  @Transform(({ value }) => {
    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (trimmed.toLowerCase() === 'negotiable') return 'Negotiable';
      if (trimmed !== '' && !Number.isNaN(Number(trimmed))) return Number(trimmed);
      return trimmed;
    }
    return value;
  })
  @IsNegotiableOrNonNegativeNumber()
  price: number | 'Negotiable';

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  quantityAvailable?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  quantityOrdered?: number;

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'boolean') return value;
    return value === 'true';
  })
  @IsBoolean()
  isOutOfStock?: boolean;

  @IsOptional()
  @IsDateString()
  createdAt?: Date;
}
