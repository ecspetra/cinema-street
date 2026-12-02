import { UserCollections } from '@/constants/enum'

export type ReactionType = 'like' | 'dislike'

export interface IReactionTarget {
	reviewId: string
	reviewedItemId: number
	collectionType: UserCollections.reviews | UserCollections.replies
	reviewedItemCollectionType: UserCollections.movie | UserCollections.tv
}

export const REACTION_LISTS: Record<ReactionType, 'likes' | 'dislikes'> = {
	like: 'likes',
	dislike: 'dislikes',
}

// All reactions to a review or reply, shared by everyone
export const getReactionsPath = ({
	reviewId,
	reviewedItemId,
	collectionType,
	reviewedItemCollectionType,
}: IReactionTarget) =>
	`reviewsReactions/${reviewedItemCollectionType}/${reviewedItemId}/${collectionType}/${reviewId}`

// The same reactions, copied into the reacting user's collection
export const getUserReactionsPath = (
	userId: string,
	{ reviewId, collectionType, reviewedItemCollectionType }: IReactionTarget
) =>
	`users/${userId}/collection/${collectionType}/${reviewedItemCollectionType}/${reviewId}`
