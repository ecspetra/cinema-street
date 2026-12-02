import { FormEvent } from 'react'
import { useRouter } from 'next/router'
import { useModal } from '@/context/ModalProvider'
import { signUp } from '@/firebase/handlers/authHandlers/signUp'
import useFormState from '@/hooks/useFormState'
import { getErrorMessage } from '@/handlers/getErrorMessage'
import {
	ERROR_MESSAGES,
	isValidEmail,
	MIN_PASSWORD_LENGTH,
} from '@/constants/errorMessages'
import { AUTH_PAGE } from '@/constants/paths'

const useSignUpForm = () => {
	const form = useFormState({ name: '', email: '', password: '' })
	const { hideModal, currentModal } = useModal()
	const router = useRouter()

	const handleSignUp = async (event: FormEvent) => {
		event.preventDefault()

		const { name, email, password } = form.values
		const isValid = form.validate({
			name: name.trim() ? '' : ERROR_MESSAGES.REQUIRED_FIELD,
			email: isValidEmail(email) ? '' : ERROR_MESSAGES.INVALID_EMAIL,
			password:
				password.length >= MIN_PASSWORD_LENGTH
					? ''
					: ERROR_MESSAGES.INVALID_PASSWORD,
		})

		if (!isValid) return

		form.setIsLoading(true)

		try {
			await signUp(email.trim(), password, name.trim())
			form.reset()
			if (currentModal) hideModal(currentModal.id)
			if (router.pathname === AUTH_PAGE) await router.push('/')
		} catch (error) {
			form.setFormError(getErrorMessage(error))
		} finally {
			form.setIsLoading(false)
		}
	}

	return { form, handleSignUp }
}

export default useSignUpForm
