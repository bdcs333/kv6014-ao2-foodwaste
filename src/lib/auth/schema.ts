/**
 * @fileoverview This file contains the Zod schemas for user authentication, including registration and login.
 * @author Jason Gubeen Sapikit
 */


import { z } from 'zod';

// Define the schema for user registration
export const accountSchema = z.object({
    firstName: z.string().trim().min(1, 'First name is required'),
    lastName: z.string().trim().min(1, 'Last name is required'),
});

export const registerSchema = accountSchema
    .extend({
        email: z.email('Invalid email address'),
        password: z.string().min(8, 'Password must be at least 8 characters'),
        confirmPassword: z.string().min(8, 'Please confirm your password')
    })
    .refine((data) => data.password === data.confirmPassword, {
        path: ['confirmPassword'],
        message: 'Passwords do not match'
    });

export const loginSchema = z.object({
        email: z.email('Invalid email address'),
        password: z.string().min(1, 'Password is required')
});