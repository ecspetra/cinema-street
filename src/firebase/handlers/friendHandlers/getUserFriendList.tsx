import { IFullUserInfo } from '../../../../interfaces'
import { getUserProfileInfo } from '@/firebase/handlers/profileHandlers/getUserProfileInfo'

export const getUserFriendList = async (
	friendIdsList: { userId: string }[]
): Promise<IFullUserInfo[]> => {
	const friends = await Promise.all(
		Object.keys(friendIdsList).map(userId => getUserProfileInfo(userId))
	)

	// Skip friends whose profiles no longer exist
	return friends.filter(friend => friend && friend.info)
}
