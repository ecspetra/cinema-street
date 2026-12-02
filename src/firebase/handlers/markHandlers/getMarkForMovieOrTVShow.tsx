import { IMark, IMarkFromDB } from '../../../../interfaces'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { MediaCollectionType } from '@/constants/enum'

type MarkType = MediaCollectionType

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
		marks.find(
			mark => mark.data.markedItemId === markConfig.markedItemId
		) ?? null
	)
}
