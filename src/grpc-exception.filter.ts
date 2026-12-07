import { Catch, ArgumentsHost } from '@nestjs/common';
import { BaseRpcExceptionFilter, RpcException } from '@nestjs/microservices';
import { Observable, throwError } from 'rxjs';

@Catch(RpcException)
export class GrpcExceptionFilter extends BaseRpcExceptionFilter {
  public catch(exception: RpcException, _host: ArgumentsHost): Observable<any> {
    return throwError(() => exception.getError());
  }
}