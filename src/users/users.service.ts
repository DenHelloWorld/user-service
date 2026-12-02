import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as crypto from 'crypto';
import {
  Customer,
  RegisterUserRequest,
  ServiceResponse,
} from '@DenHelloWorld/service-protos/dist/proto/users/user';
import { CustomerEntity, CustomerRole } from './entities/customer.entity';
import { PasswordService } from '../auth/password.service';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(CustomerEntity)
    private readonly customersRepository: Repository<CustomerEntity>,
    private readonly passwordService: PasswordService,
  ) {}

  async registerCustomer(
    request: RegisterUserRequest,
  ): Promise<ServiceResponse> {
    const password = await this.passwordService.encodePassword(
      request.password,
    );
    const verifyTokens = this.generateVerifyToken();

    const customerEntity = this.customersRepository.create({
      ...request,
      role: request.role as CustomerRole,
      password,
      verifyToken: verifyTokens.hashedVerifyToken,
    });

    const savedCustomer = await this.customersRepository.save(customerEntity);

    return {
      statusCode: HttpStatus.CREATED,
      message: 'Customer registered successfully',
      customer: this.toCustomerPayload(savedCustomer),
    };
  }

  private generateVerifyToken() {
    const verifyToken = crypto.randomBytes(32).toString('hex');
    const hashedVerifyToken = crypto
      .createHash('sha256')
      .update(verifyToken)
      .digest('hex');

    return { verifyToken, hashedVerifyToken };
  }

  private toCustomerPayload(customer: CustomerEntity): Customer {
    return {
      id: String(customer.id),
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
      phone: customer.phone,
      role: customer.role,
      isVerified: customer.isVerified,
      createdAt:
        customer.createdAt?.toISOString?.() ?? String(customer.createdAt ?? ''),
      updatedAt:
        customer.updatedAt?.toISOString?.() ?? String(customer.updatedAt ?? ''),
    };
  }
}