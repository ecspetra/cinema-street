import { ChangeEvent, FC } from 'react'
import classNames from 'classnames'
import Error from '@/app/components/UI/Error'
import {
	FIELD_ERROR_CLASS_NAME,
	FIELD_FRAME_CLASS_NAME,
	FIELD_TEXT_CLASS_NAME,
} from '@/app/components/UI/Input/fieldClassNames'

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
				'block w-full p-4 bg-transparent resize-y outline-none focus:border-white',
				FIELD_FRAME_CLASS_NAME,
				FIELD_TEXT_CLASS_NAME,
				className,
				error && FIELD_ERROR_CLASS_NAME
			)}
			placeholder={placeholder}
		/>
		{error && <Error error={error} />}
	</div>
)

export default Textarea
