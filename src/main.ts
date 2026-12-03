import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { AppModule } from './app.module';
import { GrpcExceptionFilter } from './grpc-exception.filter';
import { createRpcValidationPipe } from './common/rpc-validation.pipe';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const port = process.env.USER_SERVICE_PORT || 50051;
  const url = `0.0.0.0:${port}`;

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'user',
        protoPath: join(
          process.cwd(),
          'node_modules/@DenHelloWorld/service-protos/dist/src/proto/users/user.proto',
        ),
        loader: {
          includeDirs: [
            join(process.cwd(), 'node_modules/@DenHelloWorld/service-protos/dist/src'),
            join(process.cwd(), 'node_modules/google-protobuf'),
          ],
        },
        url,
      },
    },
  );

  app.useGlobalFilters(new GrpcExceptionFilter());
  app.useGlobalPipes(createRpcValidationPipe());

  await app.listen();
  logger.log(`gRPC UserService is running on ${url}`);
}

void bootstrap();