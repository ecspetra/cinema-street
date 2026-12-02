import { FC } from 'react'
import classNames from 'classnames'
import { faCircleNotch } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

type PropsType = {
	className?: string
	isShowText?: boolean
	type?: 'absolute' | 'static'
	size?: 'sm' | 'lg'
}

const Loader: FC<PropsType> = ({
	className,
	isShowText = false,
	type = 'absolute',
	size = 'sm',
}) => (
	<span
		role='status'
		className={classNames(
			'w-full h-full flex justify-center items-center',
			type === 'absolute' && 'absolute inset-0 bg-gray-900',
			className
		)}
	>
		<span className={isShowText ? 'mr-2' : 'sr-only'}>Loading</span>
		<FontAwesomeIcon
			className={classNames(
				'animate-spin',
				size === 'lg' ? 'w-8 h-8' : 'w-4 h-4'
			)}
			icon={faCircleNotch}
		/>
	</span>
)

export default Loader
