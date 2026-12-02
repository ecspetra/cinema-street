import { FC } from 'react'
import CollectionWrap from '@/components/Collection/CollectionWrap'
import { UserCollections } from '@/constants/enum'
import { IGeneralCollection } from '../../../interfaces'

type PropsType = {
	collection: IGeneralCollection | null
	ownerId: string
	isCurrentUserCollection?: boolean
}

const GeneralUserCollection: FC<PropsType> = ({
	collection,
	ownerId,
	isCurrentUserCollection = true,
}) => (
	<div>
		<CollectionWrap
			title='Movies'
			collectionType={UserCollections.movie}
			items={collection?.collectionMovies ?? []}
			isCurrentUserCollection={isCurrentUserCollection}
			ownerId={ownerId}
		/>
		<CollectionWrap
			title='TV shows'
			collectionType={UserCollections.tv}
			items={collection?.collectionTVShows ?? []}
			isCurrentUserCollection={isCurrentUserCollection}
			ownerId={ownerId}
		/>
		<CollectionWrap
			title='Persons'
			collectionType={UserCollections.person}
			items={collection?.collectionPersons ?? []}
			isCurrentUserCollection={isCurrentUserCollection}
			ownerId={ownerId}
		/>
		<CollectionWrap
			title='Marks'
			collectionType={UserCollections.marks}
			items={collection?.collectionMarks ?? []}
			isCurrentUserCollection={isCurrentUserCollection}
		/>
		<CollectionWrap
			title='Reviews'
			collectionType={UserCollections.reviews}
			items={collection?.allCollectionReviews ?? []}
			isCurrentUserCollection={isCurrentUserCollection}
			ownerId={ownerId}
		/>
	</div>
)

export default GeneralUserCollection
