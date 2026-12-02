import { FC } from 'react'
import { faFlag, faUser } from '@fortawesome/free-solid-svg-icons'
import Textarea from '@/app/components/UI/Input/Textarea'
import FormActions from '@/app/components/UI/FormActions'
import InputField from '@/app/components/UI/Input/InputField'
import Error from '@/app/components/UI/Error'
import CustomDatepicker from '@/app/components/UI/Datepicker'
import useProfileEditForm from '@/components/Profile/hooks/useProfileEditForm'
import { IUser } from '../../../../../interfaces'

type PropsType = {
	profileInfo: IUser
	onFormClose: () => void
}

const EditProfileForm: FC<PropsType> = ({ profileInfo, onFormClose }) => {
	const { form, handleSubmit } = useProfileEditForm(profileInfo, onFormClose)

	return (
		<form
			onSubmit={handleSubmit}
			noValidate
			className='flex flex-col gap-4 mb-12'
		>
			<InputField
				id='profileName'
				label='Name'
				value={form.values.name}
				error={form.errors.name}
				onChange={event => form.setValue('name', event.target.value)}
				icon={faUser}
				required
				placeholder='Name'
				autoComplete='name'
			/>
			<InputField
				id='profileCountry'
				label='Country'
				value={form.values.country}
				onChange={event => form.setValue('country', event.target.value)}
				icon={faFlag}
				placeholder='Country'
				autoComplete='country-name'
			/>
			<CustomDatepicker
				value={form.values.dateOfBirth}
				onChange={value => form.setValue('dateOfBirth', value)}
				label='Date of birth'
			/>
			<Textarea
				id='profileAbout'
				label='About'
				placeholder='Tell others about yourself'
				onChange={value => form.setValue('about', value)}
				value={form.values.about}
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

export default EditProfileForm
