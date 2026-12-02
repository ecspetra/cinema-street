import { FC } from 'react'
import classNames from 'classnames'

type PropsType = {
	error: string
	id?: string
	className?: string
}

const Error: FC<PropsType> = ({ error, id, className }) => (
	<span
		id={id}
		role='alert'
		className={classNames(
			'w-full text-sm text-rose-600 font-semibold block mt-2',
			className
		)}
	>
		{error}
	</span>
)

export default Error
