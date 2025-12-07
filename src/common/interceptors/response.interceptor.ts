import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

type ResponsePayload<T> = {
  status: 'success';
  data: T;
  meta: { timestamp: string; path: string };
};

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ResponsePayload<T>>
{
  intercept(context: ExecutionContext, next: CallHandler<T>): Observable<ResponsePayload<T>> {
    const request = context.switchToHttp().getRequest();
    return next.handle().pipe(
      map(
        (data): ResponsePayload<T> => ({
          status: 'success',
          meta: {
            timestamp: new Date().toISOString(),
            path: request.url,
          },
          data,
        }),
      ),
    );
  }
}
