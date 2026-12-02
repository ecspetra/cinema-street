import { IUserRecord } from '../../../../interfaces'
import { getUserProfileInfo } from '@/firebase/handlers/profileHandlers/getUserProfileInfo'

export const getUserFriendList = async (
	friendIds: Record<string, string>
): Promise<IUserRecord[]> => {
	const friends = await Promise.all(
		Object.keys(friendIds).map(getUserProfileInfo)
	)

	// Skip friends whose profiles no longer exist
	return friends.filter((friend): friend is IUserRecord => !!friend?.info)
}
