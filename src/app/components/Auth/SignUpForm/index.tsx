import { faUser, faAt, faKey } from '@fortawesome/free-solid-svg-icons'
import InputField from '@/app/components/UI/Input/InputField'
import Button from '@/app/components/UI/Button'
import Error from '@/app/components/UI/Error'
import Loader from '@/components/Loader'
import useSignUpForm from '@/hooks/useSignUpForm'

const SignUpForm = () => {
	const { form, handleSignUp } = useSignUpForm()

	return (
		<form
			onSubmit={handleSignUp}
			noValidate
			className='w-full max-w-md flex flex-col gap-4'
		>
			<InputField
				id='signUpName'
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
				id='signUpEmail'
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
				id='signUpPassword'
				label='Password'
				value={form.values.password}
				error={form.errors.password}
				onChange={event => form.setValue('password', event.target.value)}
				icon={faKey}
				required
				type='password'
				placeholder='Password'
				autoComplete='new-password'
			/>
			{form.formError && (
				<Error
					className='px-4 py-2 bg-rose-600/20 rounded-md'
					error={form.formError}
				/>
			)}
			<Button className='mt-6 !w-full' type='submit' disabled={form.isLoading}>
				{form.isLoading ? <Loader isShowText type='static' /> : 'Sign up'}
			</Button>
		</form>
	)
}

export default SignUpForm
