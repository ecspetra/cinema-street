import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthProvider'
import { useModal } from '@/context/ModalProvider'
import {
	openConfirmationModal,
	openLoginModal,
	showErrorNotification,
	showSuccessNotification,
} from '@/handlers/handleModals'
import { UserCollections } from '@/constants/enum'
import { removeCollectionItem } from '@/firebase/handlers/userCollectionHandlers/removeCollectionItem'
import { checkIfItemExistsInCollection } from '@/firebase/handlers/userCollectionHandlers/checkIfItemExistsInCollection'
import { createNewCollectionItem } from '@/firebase/handlers/userCollectionHandlers/createNewCollectionItem'

// Matches the collection-card exit transition in globals.css
const CARD_EXIT_MS = 500

type CollectionItem = { id: number; title?: string; name?: string }

// Adds a movie, TV show or person to the signed-in user's collection and
// removes it again after confirmation
export const useCollectionButton = (
	itemInfo: CollectionItem,
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
) => {
	// False while a removed card plays its exit transition
	const [isMounted, setIsMounted] = useState<boolean>(false)
	const [isCollectionItem, setIsCollectionItem] = useState<boolean>(false)
	const [isLoadingCollection, setIsLoadingCollection] =
		useState<boolean>(true)
	const { isLoggedIn } = useAuth()
	const { showModal, hideModal } = useModal()
	const { id: itemId } = itemInfo
	const itemName = itemInfo.title ?? itemInfo.name ?? 'this item'

	useEffect(() => {
		if (!isLoggedIn) {
			setIsCollectionItem(false)
			setIsLoadingCollection(false)
			setIsMounted(true)
			return
		}

		let isCurrent = true
		setIsLoadingCollection(true)

		checkIfItemExistsInCollection(itemId, collectionType)
			.then(isSaved => isCurrent && setIsCollectionItem(isSaved))
			.catch(() => isCurrent && setIsCollectionItem(false))
			.finally(() => {
				if (!isCurrent) return
				setIsLoadingCollection(false)
				setIsMounted(true)
			})

		return () => {
			isCurrent = false
		}
	}, [isLoggedIn, itemId, collectionType])

	const handleSetCollectionItem = useCallback(() => {
		if (!isLoggedIn) {
			openLoginModal(showModal)
			return
		}

		setIsLoadingCollection(true)

		createNewCollectionItem(itemId, collectionType)
			.then(() => {
				setIsCollectionItem(true)
				showSuccessNotification(showModal, 'The item was successfully added')
			})
			.catch(() => showErrorNotification(showModal))
			.finally(() => setIsLoadingCollection(false))
	}, [isLoggedIn, itemId, collectionType, showModal])

	const removeItem = useCallback(
		(modalId: string) => {
			hideModal(modalId)
			setIsLoadingCollection(true)
			setIsMounted(false)

			// Let the card leave before the collection list drops it
			setTimeout(() => {
				removeCollectionItem(itemId, collectionType)
					.then(() => {
						setIsCollectionItem(false)
						showSuccessNotification(
							showModal,
							'The item was successfully removed'
						)
					})
					.catch(() => {
						setIsMounted(true)
						showErrorNotification(showModal)
					})
					.finally(() => setIsLoadingCollection(false))
			}, CARD_EXIT_MS)
		},
		[itemId, collectionType, hideModal, showModal]
	)

	const openConfirmationPopup = useCallback(() => {
		openConfirmationModal(
			showModal,
			hideModal,
			removeItem,
			`Are you sure you want to remove ${itemName} from your collection?`
		)
	}, [showModal, hideModal, removeItem, itemName])

	return {
		isMounted,
		isLoadingCollection,
		isCollectionItem,
		onToggle: isCollectionItem ? openConfirmationPopup : handleSetCollectionItem,
	}
}
