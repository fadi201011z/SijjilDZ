import type { FastifyError, FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';

export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const Errors = {
  badRequest: (message = 'الطلب غير صالح.', details?: unknown) =>
    new AppError(400, 'BAD_REQUEST', message, details),
  unauthorized: (message = 'يرجى تسجيل الدخول أولاً.') =>
    new AppError(401, 'UNAUTHORIZED', message),
  forbidden: (message = 'لا تتمتلك صلاحيات للوصول إلى هذا المورد.') =>
    new AppError(403, 'FORBIDDEN', message),
  notFound: (message = 'المورد غير موجود.') =>
    new AppError(404, 'NOT_FOUND', message),
  conflict: (code: string, message: string) => new AppError(409, code, message),
  tooManyRequests: (message = 'محاولات كثيرة، يرجى المحاولة لاحقاً.') =>
    new AppError(429, 'RATE_LIMITED', message),
  internal: () => new AppError(500, 'INTERNAL_ERROR', 'حدث خطأ غير متوقع، يرجى المحاولة لاحقاً.'),
};

export function installErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((error: FastifyError | AppError, _request: FastifyRequest, reply: FastifyReply) => {
    if (error instanceof AppError) {
      return reply.status(error.statusCode).send({
        error: { code: error.code, message: error.message, ...(error.details ? { details: error.details } : {}) },
      });
    }

    if (error instanceof ZodError) {
      return reply.status(400).send({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'تحقق من صحة المدخلات وحاول مرة أخرى.',
          details: error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
        },
      });
    }

    // Fastify rate-limit plugin
    if (error.statusCode === 429) {
      return reply.status(429).send({
        error: { code: 'RATE_LIMITED', message: Errors.tooManyRequests().message },
      });
    }

    // PostgreSQL unique / check violations — never leak raw constraint names or SQL.
    const pgCode = (error as { code?: string }).code;
    if (pgCode === '23505') {
      return reply.status(409).send({
        error: { code: 'CONFLICT', message: 'هذه القيمة مستخدمة مسبقاً.' },
      });
    }
    if (pgCode === '23514' || pgCode === '23503') {
      return reply.status(400).send({
        error: { code: 'CONSTRAINT_VIOLATION', message: 'البيانات لا تطابق قواعد النظام.' },
      });
    }
    if ((error as { code?: string }).code === 'MAX_EMPLOYEES_PER_QR') {
      return reply.status(409).send({
        error: { code: 'MAX_EMPLOYEES_PER_QR', message: 'الحد الأقصى هو حسابان لكل رمز QR.' },
      });
    }

    if (error.statusCode && error.statusCode < 500) {
      return reply.status(error.statusCode).send({
        error: { code: error.code ?? 'BAD_REQUEST', message: error.message },
      });
    }

    app.log.error({ err: error }, 'Unhandled server error');
    return reply.status(500).send({ error: { code: 'INTERNAL_ERROR', message: Errors.internal().message } });
  });
}
