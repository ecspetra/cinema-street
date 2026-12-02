import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthProvider'
import { useModal } from '@/context/ModalProvider'
import {
	openConfirmationModal,
	openLoginModal,
	showErrorNotification,
	showSuccessNotification,
} from '@/handlers/handleModals'
import { IUser } from '../../interfaces'
import { createNewFriend } from '@/firebase/handlers/friendHandlers/createNewFriend'
import { removeFriend } from '@/firebase/handlers/friendHandlers/removeFriend'
import { checkIfUserExistsInFriendsCollection } from '@/firebase/handlers/friendHandlers/checkIfUserExistsInFriendsCollection'

// Friendship between the signed-in user and the user whose profile is open
export const useFriendsCollection = (profileUserId: string | undefined) => {
	const [isFriend, setIsFriend] = useState<boolean>(false)
	const [isLoadingFriends, setIsLoadingFriends] = useState<boolean>(true)
	const { showModal, hideModal } = useModal()
	const { isLoggedIn } = useAuth()

	useEffect(() => {
		if (!isLoggedIn || !profileUserId) {
			setIsFriend(false)
			setIsLoadingFriends(false)
			return
		}

		let isCurrent = true
		setIsLoadingFriends(true)

		checkIfUserExistsInFriendsCollection(profileUserId)
			.then(result => isCurrent && setIsFriend(result))
			.catch(() => isCurrent && setIsFriend(false))
			.finally(() => isCurrent && setIsLoadingFriends(false))

		return () => {
			isCurrent = false
		}
	}, [isLoggedIn, profileUserId])

	const handleSetNewFriend = useCallback(() => {
		if (!isLoggedIn) {
			openLoginModal(showModal)
			return
		}

		if (!profileUserId) return

		setIsLoadingFriends(true)

		createNewFriend(profileUserId)
			.then(() => {
				setIsFriend(true)
				showSuccessNotification(showModal, 'User added as friend')
			})
			.catch(() => showErrorNotification(showModal))
			.finally(() => setIsLoadingFriends(false))
	}, [isLoggedIn, profileUserId, showModal])

	const openConfirmationPopup = useCallback(
		(userInfo: IUser, parentModalId?: string) => {
			if (parentModalId) hideModal(parentModalId)

			const handleRemoveFriend = (modalId: string) => {
				hideModal(modalId)

				if (userInfo.id === profileUserId) setIsLoadingFriends(true)

				removeFriend(userInfo.id)
					.then(() => {
						if (userInfo.id === profileUserId) setIsFriend(false)
						showSuccessNotification(
							showModal,
							'User was removed from friends'
						)
					})
					.catch(() => showErrorNotification(showModal))
					.finally(() => setIsLoadingFriends(false))
			}

			openConfirmationModal(
				showModal,
				hideModal,
				handleRemoveFriend,
				`Are you sure you want to remove ${userInfo.displayName} from your friends?`
			)
		},
		[showModal, hideModal, profileUserId]
	)

	return {
		isLoadingFriends,
		isFriend,
		handleSetNewFriend,
		openConfirmationPopup,
	}
}
