import { z } from 'zod';
import { dietaryOptions } from './constants';

export const dietarySchema = z.array(
    z.enum(dietaryOptions.map(option => option.id))).max(dietaryOptions.length, 'Invalid dietary preference');