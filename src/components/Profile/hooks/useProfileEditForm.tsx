import { FormEvent } from 'react'
import { useModal } from '@/context/ModalProvider'
import { showSuccessNotification } from '@/handlers/handleModals'
import { getErrorMessage } from '@/handlers/getErrorMessage'
import { updateUserProfileInfo } from '@/firebase/handlers/profileHandlers/updateUserProfileInfo'
import useFormState from '@/hooks/useFormState'
import { ERROR_MESSAGES } from '@/constants/errorMessages'
import { IUser } from '../../../../interfaces'

const useProfileEditForm = (profileInfo: IUser, onFormClose: () => void) => {
	const form = useFormState({
		name: profileInfo.displayName,
		country: profileInfo.country ?? '',
		dateOfBirth: profileInfo.dateOfBirth ?? '',
		about: profileInfo.about ?? '',
	})
	const { showModal } = useModal()

	const handleSubmit = async (event: FormEvent) => {
		event.preventDefault()

		const { name, country, dateOfBirth, about } = form.values
		const isValid = form.validate({
			name: name.trim() ? '' : ERROR_MESSAGES.REQUIRED_FIELD,
		})

		if (!isValid) return

		form.setIsLoading(true)

		try {
			await updateUserProfileInfo({
				displayName: name.trim(),
				country: country.trim(),
				dateOfBirth,
				about: about.trim(),
			})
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

export default useProfileEditForm
