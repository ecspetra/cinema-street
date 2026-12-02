export const ERROR_MESSAGES = {
	REQUIRED_FIELD: 'This field is required',
	INVALID_EMAIL: 'Please enter a valid email address',
	INVALID_PASSWORD: 'Password length must be at least 6 characters',
	SAME_PASSWORDS: 'Your new password must not be the same as your old one',
}

export const MIN_PASSWORD_LENGTH = 6

export const isValidEmail = (email: string) => /\S+@\S+\.\S+/.test(email)
