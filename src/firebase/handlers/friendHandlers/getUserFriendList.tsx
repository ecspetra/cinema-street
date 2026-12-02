import { IUserRecord } from '../../../../interfaces'
import { getUserProfileInfo } from '@/firebase/handlers/profileHandlers/getUserProfileInfo'

export const getUserFriendList = async (
	friendIds: Record<string, string>
): Promise<IUserRecord[]> => {
	const friends = await Promise.all(
		Object.keys(friendIds).map(getUserProfileInfo)
	)

	return friends.filter((friend): friend is IUserRecord => !!friend?.info)
}
