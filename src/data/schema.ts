import z from 'zod';

export const FlowerIdSchema = z.number().gt(0);
