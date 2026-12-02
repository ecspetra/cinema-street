import { getCollectionLink, NOT_FOUND_PAGE } from '@/constants/paths'
import { IGeneralCollection } from '../../interfaces'
import { getUserCollection } from '@/handlers/getUserCollection'

export const getGeneralCollectionPage = async (
	userIdFromUrl: string | undefined,
	userId: string | undefined,
	redirect: (url: string) => void
): Promise<IGeneralCollection | null> => {
	if (!userId) return null

	if (!userIdFromUrl) {
		redirect(getCollectionLink(userId))
		return null
	}

	if (userId !== userIdFromUrl) {
		redirect(NOT_FOUND_PAGE)
		return null
	}

	return getUserCollection(userIdFromUrl)
}
