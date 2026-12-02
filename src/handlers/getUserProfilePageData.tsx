import { getUserCollection } from '@/handlers/getUserCollection'
import { IFullUserInfo } from '../../interfaces'
import { getUserFriendList } from '@/firebase/handlers/friendHandlers/getUserFriendList'
import { getUserProfileInfo } from '@/firebase/handlers/profileHandlers/getUserProfileInfo'

export class UserNotFoundError extends Error {}

export const getUserProfilePageData = async (
	userIdFromUrl: string
): Promise<IFullUserInfo> => {
	const [user, collection] = await Promise.all([
		getUserProfileInfo(userIdFromUrl),
		getUserCollection(userIdFromUrl),
	])

	if (!user?.info) throw new UserNotFoundError('User not found')

	const friends = user.friends ? await getUserFriendList(user.friends) : []

	return { info: user.info, friends, collection }
}
