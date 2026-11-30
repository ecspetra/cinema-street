import { IMarkFromDB } from '../../../../interfaces'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { UserCollections } from '@/constants/enum'

export const getMarkForMovieOrTVShow = async (
	userId: string,
	markConfig: {
		markedItemId: number
		collectionType: UserCollections.movie | UserCollections.tv
	}
): Promise<IMarkFromDB | undefined> => {
	const { markedItemId, collectionType } = markConfig
	const marksCollectionPath = `users/${userId}/collection/marks/${collectionType}`
	const marksCollectionRef = ref(database, marksCollectionPath)

	const snapshot = await get(marksCollectionRef)
	let mark: IMarkFromDB | undefined

	snapshot.forEach(childSnapshot => {
		const data = childSnapshot.val()

		if (data.markedItemId === markedItemId) {
			mark = { key: childSnapshot.key, data } as IMarkFromDB
		}
	})

	return mark
}
