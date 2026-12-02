import { useEffect, useRef } from 'react'
import { CSSTransition } from 'react-transition-group'
import Portal from '@/app/components/UI/Portal'
import Alert from '@/app/components/UI/Alert'
import ModalContent from '@/app/components/UI/Modal/ModalContent'
import { useModal } from '@/context/ModalProvider'
import { MODAL_TRANSITION, POPUP_MS } from '@/constants/transitions'

const ALERT_DURATION_MS = 4500

const Modal = () => {
	const { hideModal, isMounted, currentModal } = useModal()
	const nodeRef = useRef<HTMLDivElement | null>(null)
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
				timeout={POPUP_MS}
				appear
				classNames={MODAL_TRANSITION}
				nodeRef={nodeRef}
			>
				{isAlert ? (
					<Alert
						ref={nodeRef}
						modalText={currentModal.modalText ?? ''}
						type={currentModal.alertInfo!.type}
					/>
				) : (
					<ModalContent
						ref={nodeRef}
						currentModal={currentModal}
						onClose={() => hideModal(currentModal.id)}
					/>
				)}
			</CSSTransition>
		</Portal>
	)
}

export default Modal
