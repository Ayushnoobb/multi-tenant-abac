import { AppError } from './appError';

describe('AppError', () => {
    it('should create an error with status code', () => {
        const err = new AppError('Test Error', 400);
        expect(err.message).toBe('Test Error');
        expect(err.statusCode).toBe(400);
        expect(err.isOperational).toBe(true);
    });
});
