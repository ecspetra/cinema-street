import { faAt, faKey } from '@fortawesome/free-solid-svg-icons'
import InputField from '@/app/components/UI/Input/InputField'
import Button from '@/app/components/UI/Button'
import Error from '@/app/components/UI/Error'
import useLoginForm from '@/hooks/useLoginForm'

const LoginForm = () => {
	const { form, handleLogin } = useLoginForm()

	return (
		<form
			onSubmit={handleLogin}
			noValidate
			className='w-full max-w-md flex flex-col gap-4'
		>
			<InputField
				id='loginEmail'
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
				id='loginPassword'
				label='Password'
				value={form.values.password}
				error={form.errors.password}
				onChange={event =>
					form.setValue('password', event.target.value)
				}
				icon={faKey}
				required
				type='password'
				placeholder='Password'
				autoComplete='current-password'
			/>
			{form.formError && <Error variant='form' error={form.formError} />}
			<Button
				className='mt-6 !w-full'
				type='submit'
				isLoading={form.isLoading}
			>
				Login
			</Button>
		</form>
	)
}

export default LoginForm
