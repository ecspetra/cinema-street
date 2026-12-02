import { useEffect } from 'react'
import { CSSTransition } from 'react-transition-group'
import Portal from '@/app/components/UI/Portal'
import Alert from '@/app/components/UI/Alert'
import ModalContent from '@/app/components/UI/Modal/ModalContent'
import { MODAL_TRANSITION_MS, useModal } from '@/context/ModalProvider'

const ALERT_DURATION_MS = 4500

const Modal = () => {
	const { hideModal, isMounted, currentModal } = useModal()
	const modalId = currentModal?.id
	const isAlert = !!currentModal?.alertInfo?.isAlert

	useEffect(() => {
		if (!modalId) return

		if (isAlert) {
			const timeoutId = setTimeout(
				() => hideModal(modalId),
				ALERT_DURATION_MS
			)
			return () => clearTimeout(timeoutId)
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') hideModal(modalId)
		}

		document.addEventListener('keydown', handleKeyDown)
		return () => document.removeEventListener('keydown', handleKeyDown)
	}, [modalId, isAlert, hideModal])

	if (!currentModal) return null

	return (
		<Portal isScrollLocked={!isAlert}>
			<CSSTransition
				in={isMounted}
				timeout={MODAL_TRANSITION_MS}
				appear
				classNames='modal'
			>
				{isAlert ? (
					<Alert
						modalText={currentModal.modalText ?? ''}
						type={currentModal.alertInfo!.type}
					/>
				) : (
					<ModalContent
						currentModal={currentModal}
						onClose={() => hideModal(currentModal.id)}
					/>
				)}
			</CSSTransition>
		</Portal>
	)
}

export default Modal
