import { useEffect, useState } from 'react'
import { IMarkFromDB } from '../../../../interfaces'
import { useAuth } from '@/context/AuthProvider'
import { useModal } from '@/context/ModalProvider'
import { createNewMarkForMovieOrTVShow } from '@/firebase/handlers/markHandlers/createNewMarkForMovieOrTVShow'
import { getMarkForMovieOrTVShow } from '@/firebase/handlers/markHandlers/getMarkForMovieOrTVShow'
import { removeMarkForMovie } from '@/firebase/handlers/markHandlers/removeMarkForMovie'
import { openLoginModal, showErrorNotification } from '@/handlers/handleModals'
import { UserCollections } from '@/constants/enum'

// The signed-in user's mark for a movie or TV show
const useMark = (
	markedItemId: number,
	collectionType: UserCollections.movie | UserCollections.tv
) => {
	const [mark, setMark] = useState<IMarkFromDB | null>(null)
	const [isLoadingMark, setIsLoadingMark] = useState<boolean>(false)
	const { userId, isAuthReady } = useAuth()
	const { showModal } = useModal()

	useEffect(() => {
		// Never show a mark from the previous movie or user
		setMark(null)
		if (!userId) return

		let isCurrent = true

		getMarkForMovieOrTVShow(userId, { markedItemId, collectionType })
			.then(data => isCurrent && setMark(data))
			.catch(() => isCurrent && setMark(null))

		return () => {
			isCurrent = false
		}
	}, [userId, markedItemId, collectionType])

	const saveMark = (markValue: number) => {
		if (!userId) {
			openLoginModal(showModal)
			return
		}

		setIsLoadingMark(true)

		createNewMarkForMovieOrTVShow(
			{ markedItemId, markValue, collectionType },
			userId,
			mark?.key
		)
			.then(setMark)
			.catch(() => showErrorNotification(showModal))
			.finally(() => setIsLoadingMark(false))
	}

	const removeMark = () => {
		if (!mark) return

		setIsLoadingMark(true)

		removeMarkForMovie(userId, { markKey: mark.key, collectionType })
			.then(() => setMark(null))
			.catch(() => showErrorNotification(showModal))
			.finally(() => setIsLoadingMark(false))
	}

	return {
		markValue: mark?.data.markValue ?? 0,
		isLoadingMark,
		isLoggedIn: !!userId,
		isAuthReady,
		saveMark,
		removeMark,
	}
}

export default useMark
