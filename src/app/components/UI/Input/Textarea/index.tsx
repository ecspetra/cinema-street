import { ChangeEvent, FC } from 'react'
import classNames from 'classnames'
import Error from '@/app/components/UI/Error'

type PropsType = {
	id: string
	label: string
	onChange: (value: string) => void
	value: string
	error?: string
	placeholder?: string
	className?: string
}

const Textarea: FC<PropsType> = ({
	id,
	label,
	onChange,
	value,
	error,
	placeholder = 'Enter text...',
	className,
}) => (
	<div className='w-full'>
		<label htmlFor={id} className='sr-only'>
			{label}
		</label>
		<textarea
			id={id}
			value={value}
			onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
				onChange(event.target.value)
			}
			rows={6}
			aria-invalid={!!error}
			className={classNames(
				'w-full bg-transparent rounded p-4 text-base border border-white/20 hover:border-white focus:border-white duration-300 resize-y outline-none block',
				className,
				error && '!border-rose-600'
			)}
			placeholder={placeholder}
		/>
		{error && <Error error={error} />}
	</div>
)

export default Textarea
