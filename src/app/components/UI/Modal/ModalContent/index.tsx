import { FC, MouseEvent } from 'react'
import classNames from 'classnames'
import Button from '@/app/components/UI/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import Title from '@/app/components/UI/Title/Title'
import { IModalContent } from '../../../../../../interfaces'

type PropsType = {
	currentModal: IModalContent
	onClose: () => void
}

const ModalContent: FC<PropsType> = ({ currentModal, onClose }) => {
	const { modalTitle, modalText, modalClassName, modalContent } = currentModal

	// A click on the dimmed backdrop closes the modal
	const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
		if (event.target === event.currentTarget) onClose()
	}

	return (
		<div
			className='fixed inset-0 z-50 bg-gray-950/70 flex justify-center items-center p-4 backdrop-blur duration-300'
			onClick={handleBackdropClick}
		>
			<div
				role='dialog'
				aria-modal='true'
				aria-label={modalTitle || 'Dialog'}
				className={classNames(
					'w-full max-w-lg relative p-5 pt-14 md:p-12 bg-gray-900 rounded-lg max-h-[calc(100dvh-2rem)] overflow-hidden flex flex-col',
					modalClassName
				)}
			>
				<Button
					context='icon'
					className='!absolute top-2 right-2 md:top-4 md:right-4'
					onClick={onClose}
					ariaLabel='Close'
				>
					<FontAwesomeIcon icon={faXmark} className='w-6 h-6' />
				</Button>
				<div className='flex-grow overflow-y-auto'>
					{(modalTitle || modalText) && (
						<div className='mb-8 md:max-w-[90%]'>
							{modalTitle && (
								<Title variant='h2' className='!font-bold'>
									{modalTitle}
								</Title>
							)}
							{modalText && <p>{modalText}</p>}
						</div>
					)}
					{modalContent && <div className='relative'>{modalContent}</div>}
				</div>
			</div>
		</div>
	)
}

export default ModalContent
