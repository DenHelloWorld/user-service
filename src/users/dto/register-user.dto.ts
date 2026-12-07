import { IsEmail, IsIn, IsString, MinLength } from 'class-validator';
import { RegisterUserRequest } from '../../generated/proto/users/user';

export class RegisterUserDto implements RegisterUserRequest {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsIn(['CUSTOMER', 'ADMIN'])
  role: string;

  @IsString()
  @MinLength(6)
  password: string;
}
