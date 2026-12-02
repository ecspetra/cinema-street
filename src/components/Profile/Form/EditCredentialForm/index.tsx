import { FC } from 'react'
import { faAt, faKey } from '@fortawesome/free-solid-svg-icons'
import Button from '@/app/components/UI/Button'
import InputField from '@/app/components/UI/Input/InputField'
import Error from '@/app/components/UI/Error'
import Loader from '@/components/Loader'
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
				onChange={event => form.setValue('oldPassword', event.target.value)}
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
				onChange={event => form.setValue('newPassword', event.target.value)}
				icon={faKey}
				required
				type='password'
				placeholder='New password'
				autoComplete='new-password'
			/>
			{form.formError && (
				<Error
					className='px-4 py-2 bg-rose-600/20 rounded-md'
					error={form.formError}
				/>
			)}
			<div className='mt-6 flex flex-col sm:flex-row gap-2'>
				<Button type='submit' disabled={form.isLoading}>
					{form.isLoading ? <Loader isShowText type='static' /> : 'Update'}
				</Button>
				<Button context='filledDark' onClick={onFormClose}>
					Cancel
				</Button>
			</div>
		</form>
	)
}

export default EditCredentialForm
