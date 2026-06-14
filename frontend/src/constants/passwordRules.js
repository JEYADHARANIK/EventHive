export const PASSWORD_RULES = [
  {
    key: 'length',
    label: 'Minimum 8 characters',
    test: (password) => password.length >= 8,
  },
  {
    key: 'uppercase',
    label: 'At least one uppercase letter',
    test: (password) => /[A-Z]/.test(password),
  },
  {
    key: 'lowercase',
    label: 'At least one lowercase letter',
    test: (password) => /[a-z]/.test(password),
  },
  {
    key: 'number',
    label: 'At least one number',
    test: (password) => /\d/.test(password),
  },
  {
    key: 'special',
    label: 'At least one special character',
    test: (password) => /[^A-Za-z0-9]/.test(password),
  },
]

export function getPasswordStrength(password) {
  const score = PASSWORD_RULES.reduce((total, rule) => total + (rule.test(password) ? 1 : 0), 0)

  if (score <= 2) return { label: 'Weak', value: 'weak', score }
  if (score === 3 || score === 4) return { label: 'Medium', value: 'medium', score }
  return { label: 'Strong', value: 'strong', score }
}

export function getPasswordValidationState(password) {
  return PASSWORD_RULES.map((rule) => ({
    ...rule,
    passed: rule.test(password),
  }))
}
