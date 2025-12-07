import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { catchError, finalize, Observable } from 'rxjs';

@Injectable()
export class LoggingInterceptor<T> implements NestInterceptor<T, T> {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler<T>): Observable<T> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const { method, url } = request;
    const start = Date.now();

    const logMessage = () => {
      const statusCode = response.statusCode;
      const elapsed = Date.now() - start;
      this.logger.log(`Handled ${method} ${url} ${statusCode} (${elapsed}ms)`);
    };

    this.logger.log(`Incoming ${method} ${url}`);

    return next.handle().pipe(
      catchError((error) => {
        this.logger.error(`Error processing ${method} ${url}`, error.stack ?? error.message ?? error, 'HTTP');
        throw error;
      }),
      finalize(() => logMessage()),
    );
  }
}
