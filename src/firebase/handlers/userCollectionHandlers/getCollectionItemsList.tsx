import { UserCollections } from '@/constants/enum'
import { IFetchedResult, IItemCard, IMark } from '../../../../interfaces'
import {
	get,
	limitToFirst,
	orderByKey,
	query,
	QueryConstraint,
	ref,
	startAfter,
} from 'firebase/database'
import { database } from '@/firebase/config'
import { getCollectionItemsInfo } from '@/firebase/handlers/userCollectionHandlers/getCollectionItemsInfo'
import { getCollectionMarksList } from '@/firebase/handlers/userCollectionHandlers/getCollectionMarksList'

// A page of a user's collection. Pass itemsPerPage = null for everything.
export const getCollectionItemsList = async (
	collectionOwnerId: string,
	collectionType:
		| UserCollections.movie
		| UserCollections.person
		| UserCollections.tv
		| UserCollections.marks,
	itemsPerPage: number | null,
	lastItemId?: string
): Promise<IFetchedResult<IItemCard | IMark>> => {
	if (collectionType === UserCollections.marks) {
		return {
			items: await getCollectionMarksList(collectionOwnerId),
			isMoreDataAvailable: false,
		}
	}

	const constraints: QueryConstraint[] = [orderByKey()]
	if (lastItemId) constraints.push(startAfter(lastItemId))
	// One extra item tells whether there is another page
	if (itemsPerPage !== null) constraints.push(limitToFirst(itemsPerPage + 1))

	const snapshot = await get(
		query(
			ref(database, `users/${collectionOwnerId}/collection/${collectionType}`),
			...constraints
		)
	)
	const itemIds = Object.keys(snapshot.val() ?? {})
	const isMoreDataAvailable =
		itemsPerPage !== null && itemIds.length > itemsPerPage

	if (isMoreDataAvailable) itemIds.pop()

	return {
		items: itemIds.length
			? await getCollectionItemsInfo(itemIds, collectionType)
			: [],
		isMoreDataAvailable,
	}
}
