import { FC } from 'react'
import { faCircleNotch } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import classNames from 'classnames'

type PropsType = {
	className?: string
	isShowText?: boolean
	// 'absolute' covers its positioned parent, 'static' sits in the flow
	type?: 'absolute' | 'static'
	isPageLoader?: boolean
}

const Loader: FC<PropsType> = ({
	className,
	isShowText = false,
	type = 'absolute',
	isPageLoader = false,
}) => (
	<span
		role='status'
		className={classNames(
			'w-full h-full flex justify-center items-center',
			type === 'absolute' && 'absolute inset-0 bg-gray-900',
			className
		)}
	>
		{isShowText ? (
			<span className='mr-2'>Loading</span>
		) : (
			<span className='sr-only'>Loading</span>
		)}
		<FontAwesomeIcon
			className={classNames(
				'animate-spin',
				isPageLoader ? 'w-8 h-8' : 'w-4 h-4'
			)}
			icon={faCircleNotch}
		/>
	</span>
)

export default Loader
