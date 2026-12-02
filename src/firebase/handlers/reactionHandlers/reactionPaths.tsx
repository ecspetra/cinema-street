import { UserCollections, MediaCollectionType } from '@/constants/enum'

export type ReactionType = 'like' | 'dislike'

export interface IReactionTarget {
	reviewId: string
	reviewedItemId: number
	collectionType: UserCollections.reviews | UserCollections.replies
	reviewedItemCollectionType: MediaCollectionType
}

export const REACTION_LISTS: Record<ReactionType, 'likes' | 'dislikes'> = {
	like: 'likes',
	dislike: 'dislikes',
}

export const getReactionsPath = ({
	reviewId,
	reviewedItemId,
	collectionType,
	reviewedItemCollectionType,
}: IReactionTarget) =>
	`reviewsReactions/${reviewedItemCollectionType}/${reviewedItemId}/${collectionType}/${reviewId}`

export const getUserReactionsPath = (
	userId: string,
	{ reviewId, collectionType, reviewedItemCollectionType }: IReactionTarget
) =>
	`users/${userId}/collection/${collectionType}/${reviewedItemCollectionType}/${reviewId}`
