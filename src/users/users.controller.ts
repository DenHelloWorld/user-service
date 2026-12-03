import { Controller, UseFilters } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { ServiceResponse } from '@DenHelloWorld/service-protos/dist/proto/users/user';
import { UserService } from './users.service';
import { GrpcExceptionFilter } from './grpc-exception.filter';
import { RegisterUserDto } from './dto/register-user.dto';

@Controller()
@UseFilters(GrpcExceptionFilter)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @GrpcMethod('UserService', 'RegisterCustomer')
  registerCustomer(data: RegisterUserDto): Promise<ServiceResponse> {
    return this.userService.registerCustomer(data);
  }
}