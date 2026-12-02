import { FC } from 'react'
import { faFlag, faUser } from '@fortawesome/free-solid-svg-icons'
import Textarea from '@/app/components/UI/Input/Textarea'
import Button from '@/app/components/UI/Button'
import InputField from '@/app/components/UI/Input/InputField'
import Error from '@/app/components/UI/Error'
import CustomDatepicker from '@/app/components/UI/Datepicker'
import Loader from '@/components/Loader'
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

export default EditProfileForm
