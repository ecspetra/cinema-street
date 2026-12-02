import { FormEvent } from 'react'
import { useRouter } from 'next/router'
import { useModal } from '@/context/ModalProvider'
import { signIn } from '@/firebase/handlers/authHandlers/signIn'
import { auth } from '@/firebase/config'
import useFormState from '@/hooks/useFormState'
import { getErrorMessage } from '@/handlers/getErrorMessage'
import { ERROR_MESSAGES, isValidEmail } from '@/constants/errorMessages'
import {
	AUTH_PAGE,
	COLLECTION_PAGE,
	CURRENT_USER_COLLECTION_PAGE,
} from '@/constants/paths'

const useLoginForm = () => {
	const form = useFormState({ email: '', password: '' })
	const { hideModal, currentModal } = useModal()
	const router = useRouter()

	const handleLogin = async (event: FormEvent) => {
		event.preventDefault()

		const { email, password } = form.values
		const isValid = form.validate({
			email: isValidEmail(email) ? '' : ERROR_MESSAGES.INVALID_EMAIL,
			password: password ? '' : ERROR_MESSAGES.REQUIRED_FIELD,
		})

		if (!isValid) return

		form.setIsLoading(true)

		try {
			await signIn(email.trim(), password)
			form.reset()
			if (currentModal) hideModal(currentModal.id)

			if (router.pathname === AUTH_PAGE) {
				await router.push('/')
			} else if (router.pathname === COLLECTION_PAGE && auth.currentUser) {
				await router.push(
					CURRENT_USER_COLLECTION_PAGE.replace(
						'{userId}',
						auth.currentUser.uid
					)
				)
			}
		} catch (error) {
			form.setFormError(getErrorMessage(error))
		} finally {
			form.setIsLoading(false)
		}
	}

	return { form, handleLogin }
}

export default useLoginForm
