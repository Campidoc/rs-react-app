import { describe, it, expect } from 'vitest';
import { formSchema } from './formSchema';

describe('formSchema', () => {
  const validData = {
    name: 'John Doe',
    age: 25,
    email: 'john@example.com',
    gender: 'male',
    country: 'USA',
    password: 'Password123!',
    confirmPassword: 'Password123!',
    terms: true,
    image: 'base64image',
  };

  it('validates correct data', () => {
    const result = formSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('requires name', () => {
    const result = formSchema.safeParse({ ...validData, name: '' });
    expect(result.success).toBe(false);
  });

  it('requires name first letter uppercase', () => {
    const result = formSchema.safeParse({ ...validData, name: 'john' });
    expect(result.success).toBe(false);
  });

  it('requires valid email', () => {
    const result = formSchema.safeParse({ ...validData, email: 'invalid' });
    expect(result.success).toBe(false);
  });

  it('requires age positive', () => {
    const result = formSchema.safeParse({ ...validData, age: -5 });
    expect(result.success).toBe(false);
  });

  it('requires passwords to match', () => {
    const result = formSchema.safeParse({ ...validData, confirmPassword: 'different' });
    expect(result.success).toBe(false);
  });

  it('requires terms accepted', () => {
    const result = formSchema.safeParse({ ...validData, terms: false });
    expect(result.success).toBe(false);
  });
});