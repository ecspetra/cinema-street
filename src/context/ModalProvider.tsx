import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
	ReactNode,
} from 'react'
import { useRouter } from 'next/router'
import { IModalContent } from '../../interfaces'

// Matches the exit transition in globals.css
export const MODAL_TRANSITION_MS = 300

type ModalContextType = {
	showModal: (content: IModalContent) => void
	hideModal: (modalId: string) => void
	currentModal: IModalContent | null
	// False while the current modal plays its exit transition
	isMounted: boolean
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

export const useModal = () => {
	const context = useContext(ModalContext)
	if (!context) {
		throw new Error('useModal must be used within a ModalProvider')
	}
	return context
}

export const ModalProvider = ({ children }: { children: ReactNode }) => {
	const [modalQueue, setModalQueue] = useState<IModalContent[]>([])
	const [closingModalId, setClosingModalId] = useState<string | null>(null)
	const router = useRouter()
	const currentModal = modalQueue[modalQueue.length - 1] ?? null

	const showModal = useCallback((modal: IModalContent) => {
		setModalQueue(prevQueue => [...prevQueue, modal])
	}, [])

	const hideModal = useCallback((modalId: string) => {
		setClosingModalId(modalId)

		setTimeout(() => {
			setModalQueue(prevQueue =>
				prevQueue.filter(modal => modal.id !== modalId)
			)
			setClosingModalId(prevId => (prevId === modalId ? null : prevId))
		}, MODAL_TRANSITION_MS)
	}, [])

	// Modals belong to the page they were opened on
	useEffect(() => {
		const closeAllModals = () => setModalQueue([])

		router.events.on('routeChangeStart', closeAllModals)
		return () => router.events.off('routeChangeStart', closeAllModals)
	}, [router.events])

	const value = useMemo(
		() => ({
			showModal,
			hideModal,
			currentModal,
			isMounted: !!currentModal && currentModal.id !== closingModalId,
		}),
		[showModal, hideModal, currentModal, closingModalId]
	)

	return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
}
