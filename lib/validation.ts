/**
 * Form validation utilities and schemas
 * Provides centralized validation logic for all forms in the application
 */

import { CustomerInfo } from '../types';

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof CustomerInfo, string>>;
}

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: string) => boolean;
  errorMessage?: string | null;
}

export const validationRules: Record<keyof CustomerInfo, ValidationRule> = {
  customerName: {
    required: true,
    minLength: 2,
    maxLength: 100,
    errorMessage: 'الرجاء إدخال الاسم الكامل (حرفين على الأقل)',
  },
  phoneNumber: {
    required: true,
    pattern: /^\d{7,20}$/,
    errorMessage: 'الرجاء إدخال رقم هاتف صحيح (أرقام فقط، بين 7 و 20 رقم)',
  },
  city: {
    required: true,
    minLength: 2,
    maxLength: 50,
    errorMessage: 'الرجاء تحديد أو كتابة المدينة',
  },
  area: {
    required: true,
    minLength: 2,
    maxLength: 50,
    errorMessage: 'الرجاء إدخال المنطقة أو الحي',
  },
  deliveryAddress: {
    required: true,
    minLength: 5,
    maxLength: 300,
    errorMessage: 'الرجاء إدخال عنوان التوصيل بالتفصيل (5 أحرف على الأقل)',
  },
  notes: {
    required: false,
    maxLength: 500,
    errorMessage: 'الملاحظات لا يمكن أن تتجاوز 500 حرف',
  },
};

/**
 * Validate a single field against its rules
 */
export function validateField(fieldName: keyof CustomerInfo, value: string): string | null {
  const rules = validationRules[fieldName];
  if (!rules) return null;

  const trimmedValue = value.trim();

  // Check required fields
  if (rules.required && trimmedValue.length === 0) {
    return rules.errorMessage || null;
  }

  // Skip non-required empty fields
  if (!rules.required && trimmedValue.length === 0) {
    return null;
  }

  // Check min length
  if (rules.minLength && trimmedValue.length < rules.minLength) {
    return rules.errorMessage || null;
  }

  // Check max length
  if (rules.maxLength && trimmedValue.length > rules.maxLength) {
    return rules.errorMessage || null;
  }

  // Check pattern
  if (rules.pattern && !rules.pattern.test(trimmedValue)) {
    return rules.errorMessage || null;
  }

  // Check custom validation
  if (rules.custom && !rules.custom(trimmedValue)) {
    return rules.errorMessage || null;
  }

  return null;
}

/**
 * Validate customer information form
 */
export function validateCustomerInfo(data: CustomerInfo): ValidationResult {
  const errors: Partial<Record<keyof CustomerInfo, string>> = {};

  // Validate each field
  for (const field in validationRules) {
    const fieldValue = data[field as keyof CustomerInfo] || '';
    const error = validateField(field as keyof CustomerInfo, fieldValue);
    if (error) {
      errors[field as keyof CustomerInfo] = error;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Sanitize customer input to prevent XSS and other attacks
 */
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/["']/g, ''); // Remove quotes to prevent injection
}

/**
 * Format phone number for display
 */
export function formatPhoneNumber(phoneNumber: string): string {
  const cleaned = phoneNumber.replace(/\D/g, '');
  
  if (cleaned.length === 11 && cleaned.startsWith('07')) {
    return `07${cleaned.slice(2,5)} ${cleaned.slice(5,8)} ${cleaned.slice(8)}`;
  }
  
  return phoneNumber;
}