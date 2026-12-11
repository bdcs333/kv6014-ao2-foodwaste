import { describe, it, expect } from 'vitest';
import { registerSchema } from '../profile/auth';

const validData = {
    firstName: 'Test',
    lastName: 'Test',
    email: 'test@example.com',
    password: 'password123',
    confirmPassword: 'password123'
    };

    describe('Registration Validation', () => {
        it('accepts valid registration details', () => {
            const result = registerSchema.safeParse(validData);

            expect(result.success).toBe(true);
        });

        it('rejects an invalid email', () => {
            const result = registerSchema.safeParse({
            ...validData,
            email: 'invalid-email'
            });

            expect(result.success).toBe(false);
        });

        it('rejects passwords shorter than 8 characters', () => {
            const result = registerSchema.safeParse({
            ...validData,
            password: '1234567',
            confirmPassword: '1234567'
            });

            expect(result.success).toBe(false);
        });

        it('rejects mismatched passwords', () => {
            const result = registerSchema.safeParse({
            ...validData,
            confirmPassword: 'different123'
            });

            expect(result.success).toBe(false);
        });
    });