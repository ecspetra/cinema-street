import { useEffect, useState } from 'react'
import { useModal } from '@/context/ModalProvider'
import { showErrorNotification } from '@/handlers/handleModals'
import { FADE_MS } from '@/constants/transitions'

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
				setIsVisible(true)
				showErrorNotification(showModal)
			})
		}, FADE_MS)
	}

	return { isVisible, removeCard }
}

export default useRemovableCard
