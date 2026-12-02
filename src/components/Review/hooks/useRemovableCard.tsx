import { useEffect, useState } from 'react'
import { useModal } from '@/context/ModalProvider'
import { showErrorNotification } from '@/handlers/handleModals'

// Matches the fade transition in globals.css
export const CARD_FADE_MS = 500

// Visibility of a review or reply card that fades in when ready and fades
// out before it is removed
const useRemovableCard = (isReady: boolean, remove: () => Promise<void>) => {
	const [isVisible, setIsVisible] = useState<boolean>(false)
	const { showModal } = useModal()

	useEffect(() => {
		if (isReady) setIsVisible(true)
	}, [isReady])

	const removeCard = () => {
		setIsVisible(false)

		setTimeout(() => {
			remove().catch(() => {
				// Removal failed: show the card again
				setIsVisible(true)
				showErrorNotification(showModal)
			})
		}, CARD_FADE_MS)
	}

	return { isVisible, removeCard }
}

export default useRemovableCard
