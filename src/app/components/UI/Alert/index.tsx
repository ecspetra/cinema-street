import { forwardRef } from 'react'
import classNames from 'classnames'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck, faXmark } from '@fortawesome/free-solid-svg-icons'

type PropsType = {
	modalText: string
	type: 'success' | 'error'
}

const Alert = forwardRef<HTMLDivElement, PropsType>(
	({ modalText, type }, ref) => {
		const isErrorAlert = type === 'error'

		return (
			<div
				ref={ref}
				className='fixed top-0 inset-x-0 z-50 px-4 pt-4 md:pt-12 flex justify-center pointer-events-none'
			>
				<div
					role={isErrorAlert ? 'alert' : 'status'}
					className={classNames(
						'w-full max-w-md p-4 md:p-6 rounded-lg flex items-center text-sm md:text-base font-semibold pointer-events-auto',
						isErrorAlert ? 'bg-red-600' : 'bg-green-600'
					)}
				>
					<FontAwesomeIcon
						icon={isErrorAlert ? faXmark : faCircleCheck}
						className='text-2xl mr-4 flex-none'
					/>
					{modalText}
				</div>
			</div>
		)
	}
)

Alert.displayName = 'Alert'

export default Alert
