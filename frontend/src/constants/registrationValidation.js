import { PASSWORD_RULES } from './passwordRules'

export const registrationValidation = {
  fullName: {
    required: 'Full Name is required.',
    minLength: {
      value: 3,
      message: 'Full Name must be at least 3 characters.',
    },
  },
  email: {
    required: 'Email Address is required.',
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Enter a valid email address.',
    },
  },
  password: {
    required: 'Password is required.',
    validate: {
      length: (value) =>
        value.length >= 8 || 'Password must be at least 8 characters long.',
      uppercase: (value) =>
        PASSWORD_RULES[1].test(value) || 'Include at least one uppercase letter.',
      lowercase: (value) =>
        PASSWORD_RULES[2].test(value) || 'Include at least one lowercase letter.',
      number: (value) => PASSWORD_RULES[3].test(value) || 'Include at least one number.',
      special: (value) =>
        PASSWORD_RULES[4].test(value) || 'Include at least one special character.',
    },
  },
  confirmPassword: {
    required: 'Confirm Password is required.',
  },
  role: {
    required: 'Role is required.',
  },
}
