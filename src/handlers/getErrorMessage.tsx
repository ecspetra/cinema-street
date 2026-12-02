import { FirebaseError } from 'firebase/app'

const AUTH_ERROR_MESSAGES: Record<string, string> = {
	'auth/email-already-in-use': 'An account with this email already exists',
	'auth/invalid-email': 'Please enter a valid email address',
	'auth/invalid-credential': 'The email or password is incorrect',
	'auth/invalid-login-credentials': 'The email or password is incorrect',
	'auth/user-not-found': 'The email or password is incorrect',
	'auth/wrong-password': 'The email or password is incorrect',
	'auth/weak-password': 'Password length must be at least 6 characters',
	'auth/too-many-requests': 'Too many attempts. Please try again later',
	'auth/network-request-failed': 'Please check your internet connection',
	'auth/requires-recent-login': 'Please sign in again to change this',
}

// Turns an error into a sentence that can be shown to the visitor
export const getErrorMessage = (error: unknown) => {
	if (error instanceof FirebaseError && AUTH_ERROR_MESSAGES[error.code]) {
		return AUTH_ERROR_MESSAGES[error.code]
	}

	return 'Something went wrong. Please try again'
}
