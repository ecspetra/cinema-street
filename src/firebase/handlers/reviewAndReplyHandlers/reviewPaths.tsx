import { UserCollections } from '@/constants/enum'

export interface IReviewLocation {
	reviewedItemId: number | string
	collectionType: UserCollections.reviews | UserCollections.replies
	reviewedItemCollectionType: UserCollections.movie | UserCollections.tv
}

// Reviews and replies are stored twice: under the movie or TV show, and in
// the author's collection
export const getItemReviewsPath = ({
	reviewedItemId,
	collectionType,
	reviewedItemCollectionType,
}: IReviewLocation) =>
	`${reviewedItemCollectionType}/${reviewedItemId}/${collectionType}`

export const getUserReviewsPath = (
	userId: string,
	{ collectionType, reviewedItemCollectionType }: IReviewLocation
) => `users/${userId}/collection/${collectionType}/${reviewedItemCollectionType}`
