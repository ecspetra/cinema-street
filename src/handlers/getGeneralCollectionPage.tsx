import { CURRENT_USER_COLLECTION_PAGE } from '@/constants/paths'
import { IGeneralCollection } from '../../interfaces'
import { getUserCollection } from '@/handlers/getUserCollection'

// Returns null when there is nothing to show yet: the visitor is signed out,
// or is being redirected to their own collection
export const getGeneralCollectionPage = async (
	userIdFromUrl: string | undefined,
	userId: string | undefined,
	redirect: (url: string) => void
): Promise<IGeneralCollection | null> => {
	if (!userId) return null

	if (!userIdFromUrl) {
		redirect(CURRENT_USER_COLLECTION_PAGE.replace('{userId}', userId))
		return null
	}

	if (userId !== userIdFromUrl) {
		redirect('/404')
		return null
	}

	return getUserCollection(userIdFromUrl)
}
