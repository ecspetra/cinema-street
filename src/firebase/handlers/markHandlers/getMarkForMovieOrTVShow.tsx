import { IMark, IMarkFromDB } from '../../../../interfaces'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { UserCollections } from '@/constants/enum'

type MarkType = UserCollections.movie | UserCollections.tv

// A list page shows a mark on every card, so the user's marks are read once
// and shared until a mark changes
const marksRequests = new Map<string, Promise<IMarkFromDB[]>>()

export const invalidateMarksCache = () => marksRequests.clear()

const getUserMarks = (userId: string, collectionType: MarkType) => {
	const cacheKey = `${userId}/${collectionType}`
	let request = marksRequests.get(cacheKey)

	if (!request) {
		request = get(
			ref(database, `users/${userId}/collection/marks/${collectionType}`)
		)
			.then(snapshot => {
				const marks: IMarkFromDB[] = []

				snapshot.forEach(childSnapshot => {
					marks.push({
						key: childSnapshot.key!,
						data: childSnapshot.val() as IMark,
					})
				})

				return marks
			})
			.catch(error => {
				marksRequests.delete(cacheKey)
				throw error
			})
		marksRequests.set(cacheKey, request)
	}

	return request
}

export const getMarkForMovieOrTVShow = async (
	userId: string,
	markConfig: { markedItemId: number; collectionType: MarkType }
): Promise<IMarkFromDB | null> => {
	const marks = await getUserMarks(userId, markConfig.collectionType)

	return (
		marks.find(mark => mark.data.markedItemId === markConfig.markedItemId) ??
		null
	)
}
