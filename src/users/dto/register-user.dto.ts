import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';
import { RegisterUserRequest } from '../../generated/proto/users/user';
import { CustomerRole } from '../entities/customer.entity';

export class RegisterUserDto implements RegisterUserRequest {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsEnum(CustomerRole)
  role: CustomerRole;

  @IsString()
  @MinLength(6)
  password: string;
}
