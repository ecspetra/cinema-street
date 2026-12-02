import { FC, ChangeEvent } from 'react'
import classNames from 'classnames'
import Error from '@/app/components/UI/Error'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFileArrowUp } from '@fortawesome/free-solid-svg-icons'

type PropsType = {
	id: string
	onChange: (event: ChangeEvent<HTMLInputElement>) => void
	error?: string
	className?: string
}

const FileInputField: FC<PropsType> = ({ id, onChange, error, className }) => (
	<>
		<label
			htmlFor={id}
			className={classNames(
				'w-full min-h-[48px] bg-gray-800 rounded-3xl hover:bg-gray-700 focus-within:outline focus-within:outline-2 focus-within:outline-white font-medium text-sm p-3 flex justify-center items-center duration-300 cursor-pointer',
				className
			)}
		>
			<FontAwesomeIcon icon={faFileArrowUp} className='mr-2' />
			Upload image
			<input
				onChange={onChange}
				type='file'
				id={id}
				accept='image/*'
				className='sr-only'
			/>
		</label>
		{error && <Error className='text-center' error={error} />}
	</>
)

export default FileInputField
