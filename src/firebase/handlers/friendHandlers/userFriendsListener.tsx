import { Dispatch, SetStateAction } from 'react'
import { IUserRecord } from '../../../../interfaces'
import { onChildAdded, onChildRemoved, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { getUserProfileInfo } from '@/firebase/handlers/profileHandlers/getUserProfileInfo'

// Keeps a user's friend list in sync with the database
export const userFriendsListener = (
	userId: string,
	setFriends: Dispatch<SetStateAction<IUserRecord[]>>
) => {
	const friendsRef = ref(database, `users/${userId}/friends`)

	const unsubscribeFriendAdded = onChildAdded(friendsRef, async snapshot => {
		const friendId: string = snapshot.val()
		const friend = await getUserProfileInfo(friendId)

		// Deleted accounts have no profile to show
		if (!friend?.info) return

		setFriends(prevFriends =>
			prevFriends.some(item => item.info.id === friendId)
				? prevFriends
				: [friend, ...prevFriends]
		)
	})

	const unsubscribeFriendRemoved = onChildRemoved(friendsRef, snapshot => {
		const friendId: string = snapshot.val()
		setFriends(prevFriends =>
			prevFriends.filter(item => item.info.id !== friendId)
		)
	})

	return () => {
		unsubscribeFriendAdded()
		unsubscribeFriendRemoved()
	}
}
