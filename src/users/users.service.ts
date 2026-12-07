import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as crypto from 'crypto';
import { ServiceResponse } from '../generated/proto/users/user';
import { Customer } from '../generated/proto/users/customer';
import { CustomerEntity } from './entities/customer.entity';
import { PasswordService } from '../auth/password.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { VerifyTokenPair } from './users.model';
import { toTimestamp } from '../common/timestamp.util';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(CustomerEntity)
    private readonly customersRepository: Repository<CustomerEntity>,
    private readonly passwordService: PasswordService,
  ) {}

  public async registerCustomer(
    request: RegisterUserDto,
  ): Promise<ServiceResponse> {
    const password = await this.passwordService.encodePassword(
      request.password,
    );
    const verifyTokens = this.generateVerifyToken();

    const customerEntity = this.customersRepository.create({
      firstName: request.firstName,
      lastName: request.lastName,
      email: request.email,
      phone: request.phone,
      role: request.role,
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

  private generateVerifyToken(): VerifyTokenPair {
    const verifyToken = crypto.randomBytes(32).toString('hex');
    const hashedVerifyToken = crypto
      .createHash('sha256')
      .update(verifyToken)
      .digest('hex');

    return { verifyToken, hashedVerifyToken };
  }

  private toCustomerPayload(customer: CustomerEntity): Customer {
    return {
      id: customer.id,
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
      phone: customer.phone,
      role: customer.role,
      isVerified: customer.isVerified,
      createdAt: toTimestamp(customer.createdAt),
      updatedAt: toTimestamp(customer.updatedAt),
    };
  }
}