import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthProvider'
import { useModal } from '@/context/ModalProvider'
import {
	openConfirmationModal,
	openLoginModal,
	showErrorNotification,
	showSuccessNotification,
} from '@/handlers/handleModals'
import { ItemCollectionType } from '@/constants/enum'
import { FADE_MS } from '@/constants/transitions'
import { removeCollectionItem } from '@/firebase/handlers/userCollectionHandlers/removeCollectionItem'
import { checkIfItemExistsInCollection } from '@/firebase/handlers/userCollectionHandlers/checkIfItemExistsInCollection'
import { createNewCollectionItem } from '@/firebase/handlers/userCollectionHandlers/createNewCollectionItem'

export type CollectionItem = { id: number; title?: string; name?: string }

export const useCollectionButton = (
	itemInfo: CollectionItem,
	collectionType: ItemCollectionType
) => {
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

	const addItem = useCallback(() => {
		if (!isLoggedIn) {
			openLoginModal(showModal)
			return
		}

		setIsLoadingCollection(true)

		createNewCollectionItem(itemId, collectionType)
			.then(() => {
				setIsCollectionItem(true)
				showSuccessNotification(
					showModal,
					'The item was successfully added'
				)
			})
			.catch(() => showErrorNotification(showModal))
			.finally(() => setIsLoadingCollection(false))
	}, [isLoggedIn, itemId, collectionType, showModal])

	const removeItem = useCallback(
		(modalId: string) => {
			hideModal(modalId)
			setIsLoadingCollection(true)
			setIsMounted(false)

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
			}, FADE_MS)
		},
		[itemId, collectionType, hideModal, showModal]
	)

	const confirmRemoval = useCallback(() => {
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
		onToggle: isCollectionItem ? confirmRemoval : addItem,
	}
}
