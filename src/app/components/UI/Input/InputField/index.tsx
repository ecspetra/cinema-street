import { ChangeEventHandler, FC, useState } from 'react'
import classNames from 'classnames'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { IconProp } from '@fortawesome/fontawesome-svg-core'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import Error from '@/app/components/UI/Error'
import {
	FIELD_ERROR_CLASS_NAME,
	FIELD_FRAME_CLASS_NAME,
	FIELD_LABEL_CLASS_NAME,
	FIELD_TEXT_CLASS_NAME,
	getFieldLabel,
} from '@/app/components/UI/Input/fieldClassNames'

type PropsType = {
	id: string
	label: string
	value: string
	onChange: ChangeEventHandler<HTMLInputElement>
	error?: string
	type?: 'password' | 'text' | 'email' | 'search'
	placeholder?: string
	className?: string
	additionalInputClassName?: string
	icon?: IconProp
	required?: boolean
	autoComplete?: string
}

const InputField: FC<PropsType> = ({
	id,
	label,
	value,
	onChange,
	error,
	type = 'text',
	placeholder = 'Enter your text...',
	className,
	additionalInputClassName,
	icon,
	required,
	autoComplete,
}) => {
	const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false)
	const isPasswordInput = type === 'password'
	const errorId = `${id}-error`

	return (
		<div className='w-full h-full'>
			<div
				className={classNames(
					'w-full h-full bg-black/40 pt-1 px-3 pb-2',
					FIELD_FRAME_CLASS_NAME,
					className,
					error && FIELD_ERROR_CLASS_NAME
				)}
			>
				<label
					htmlFor={id}
					className={classNames('block', FIELD_LABEL_CLASS_NAME)}
				>
					{getFieldLabel(label, required)}
				</label>
				<span
					className={classNames(
						'w-full flex items-center gap-2',
						additionalInputClassName
					)}
				>
					{icon && (
						<FontAwesomeIcon
							className='text-sm flex-none'
							icon={icon}
						/>
					)}
					<input
						value={value}
						onChange={onChange}
						type={
							isPasswordInput && isPasswordVisible ? 'text' : type
						}
						id={id}
						placeholder={placeholder}
						required={required}
						autoComplete={autoComplete}
						aria-invalid={!!error}
						aria-describedby={error ? errorId : undefined}
						className={classNames(
							'truncate w-full min-w-0 h-8 bg-transparent outline-none appearance-none [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none',
							FIELD_TEXT_CLASS_NAME
						)}
					/>
					{isPasswordInput && (
						<button
							type='button'
							className='flex-none w-8 h-8 flex justify-center items-center text-gray-300 hover:text-white'
							onClick={() =>
								setIsPasswordVisible(!isPasswordVisible)
							}
							aria-label={
								isPasswordVisible
									? 'Hide password'
									: 'Show password'
							}
						>
							<FontAwesomeIcon
								icon={isPasswordVisible ? faEyeSlash : faEye}
							/>
						</button>
					)}
				</span>
			</div>
			{error && <Error id={errorId} error={error} />}
		</div>
	)
}

export default InputField
