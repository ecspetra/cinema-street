import { FC } from 'react'
import classNames from 'classnames'

type PropsType = {
	error: string
	id?: string
	variant?: 'field' | 'form'
	className?: string
}

const Error: FC<PropsType> = ({ error, id, variant = 'field', className }) => (
	<span
		id={id}
		role='alert'
		className={classNames(
			'w-full text-sm text-rose-600 font-semibold block mt-2',
			variant === 'form' && 'px-4 py-2 bg-rose-600/20 rounded-md',
			className
		)}
	>
		{error}
	</span>
)

export default Error
