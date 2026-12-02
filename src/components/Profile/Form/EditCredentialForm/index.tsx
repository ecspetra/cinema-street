import { FC } from 'react'
import { faAt, faKey } from '@fortawesome/free-solid-svg-icons'
import FormActions from '@/app/components/UI/FormActions'
import InputField from '@/app/components/UI/Input/InputField'
import Error from '@/app/components/UI/Error'
import useProfileEditCredentialForm from '@/components/Profile/hooks/useProfileEditCredentialForm'

type PropsType = {
	currentEmail: string
	onFormClose: () => void
}

const EditCredentialForm: FC<PropsType> = ({ currentEmail, onFormClose }) => {
	const { form, handleSubmit } = useProfileEditCredentialForm(
		currentEmail,
		onFormClose
	)

	return (
		<form
			onSubmit={handleSubmit}
			noValidate
			className='flex flex-col gap-4 mb-12'
		>
			<InputField
				id='credentialEmail'
				type='email'
				label='Email'
				value={form.values.email}
				error={form.errors.email}
				onChange={event => form.setValue('email', event.target.value)}
				icon={faAt}
				required
				placeholder='Email'
				autoComplete='email'
			/>
			<InputField
				id='credentialOldPassword'
				label='Old password'
				value={form.values.oldPassword}
				error={form.errors.oldPassword}
				onChange={event =>
					form.setValue('oldPassword', event.target.value)
				}
				icon={faKey}
				required
				type='password'
				placeholder='Old password'
				autoComplete='current-password'
			/>
			<InputField
				id='credentialNewPassword'
				label='New password'
				value={form.values.newPassword}
				error={form.errors.newPassword}
				onChange={event =>
					form.setValue('newPassword', event.target.value)
				}
				icon={faKey}
				required
				type='password'
				placeholder='New password'
				autoComplete='new-password'
			/>
			{form.formError && <Error variant='form' error={form.formError} />}
			<FormActions
				submitLabel='Update'
				isLoading={form.isLoading}
				onCancel={onFormClose}
			/>
		</form>
	)
}

export default EditCredentialForm
