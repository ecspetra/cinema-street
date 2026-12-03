import { FormEvent } from 'react'
import { useModal } from '@/context/ModalProvider'
import { useAuth } from '@/context/AuthProvider'
import { showSuccessNotification } from '@/handlers/handleModals'
import { getErrorMessage } from '@/handlers/getErrorMessage'
import { updateUserCredential } from '@/firebase/handlers/profileHandlers/updateUserCredential'
import useFormState from '@/hooks/useFormState'
import {
	ERROR_MESSAGES,
	isValidEmail,
	MIN_PASSWORD_LENGTH,
} from '@/constants/errorMessages'

const getNewPasswordError = (newPassword: string, oldPassword: string) => {
	if (newPassword.length < MIN_PASSWORD_LENGTH) {
		return ERROR_MESSAGES.INVALID_PASSWORD
	}

	return newPassword === oldPassword ? ERROR_MESSAGES.SAME_PASSWORDS : ''
}

const useProfileEditCredentialForm = (
	currentEmail: string,
	onFormClose: () => void
) => {
	const form = useFormState({
		email: currentEmail,
		oldPassword: '',
		newPassword: '',
	})
	const { showModal } = useModal()
	const { refreshAuthUser } = useAuth()

	const handleSubmit = async (event: FormEvent) => {
		event.preventDefault()

		const { email, oldPassword, newPassword } = form.values
		const isValid = form.validate({
			email: isValidEmail(email) ? '' : ERROR_MESSAGES.INVALID_EMAIL,
			oldPassword: oldPassword ? '' : ERROR_MESSAGES.REQUIRED_FIELD,
			newPassword: getNewPasswordError(newPassword, oldPassword),
		})

		if (!isValid) return

		form.setIsLoading(true)

		try {
			await updateUserCredential({
				email: email.trim(),
				oldPassword,
				newPassword,
			})
			refreshAuthUser()
			onFormClose()
			showSuccessNotification(
				showModal,
				'Your profile was successfully updated'
			)
		} catch (error) {
			form.setFormError(getErrorMessage(error))
		} finally {
			form.setIsLoading(false)
		}
	}

	return { form, handleSubmit }
}

export default useProfileEditCredentialForm
