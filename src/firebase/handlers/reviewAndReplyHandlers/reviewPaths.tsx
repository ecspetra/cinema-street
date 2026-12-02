import { UserCollections, MediaCollectionType } from '@/constants/enum'

export interface IReviewLocation {
	reviewedItemId: number | string
	collectionType: UserCollections.reviews | UserCollections.replies
	reviewedItemCollectionType: MediaCollectionType
}

export const getItemReviewsPath = ({
	reviewedItemId,
	collectionType,
	reviewedItemCollectionType,
}: IReviewLocation) =>
	`${reviewedItemCollectionType}/${reviewedItemId}/${collectionType}`

export const getUserReviewsPath = (
	userId: string,
	{ collectionType, reviewedItemCollectionType }: IReviewLocation
) =>
	`users/${userId}/collection/${collectionType}/${reviewedItemCollectionType}`
