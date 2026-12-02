import { GetServerSidePropsContext } from 'next'
import ErrorScreen from '@/app/components/UI/Error/ErrorScreen'
import PageHero from '@/components/PageHero'
import SpecificCollectionItemsList from '@/components/Collection/SpecificCollectionItemsList'
import { getSpecificCollectionPage } from '@/handlers/getSpecificCollectionPage'
import { getUserIdFromRequest } from '@/handlers/getUserIdFromRequest'
import { COLLECTION_PAGE_TOP_BANNER_IMAGE } from '@/constants/images'
import { UserCollections } from '@/constants/enum'
import { IFetchedResult, IItemCard } from '../../../interfaces'

const LIST_TITLES = {
	[UserCollections.movie]: 'Movies from your collection',
	[UserCollections.tv]: 'TV shows from your collection',
	[UserCollections.person]: 'Persons from your collection',
}

type CollectionType = keyof typeof LIST_TITLES

type PropsType = {
	collectionType: CollectionType
	itemsList: IFetchedResult<IItemCard> | null
}

const SpecificCollectionPage = ({ collectionType, itemsList }: PropsType) => {
	if (!itemsList) return <ErrorScreen />

	return (
		<>
			<PageHero
				imagePath={COLLECTION_PAGE_TOP_BANNER_IMAGE}
				title='My collection'
			/>
			<SpecificCollectionItemsList
				key={collectionType}
				collectionType={collectionType}
				items={itemsList.items}
				isMoreDataAvailable={itemsList.isMoreDataAvailable}
				title={LIST_TITLES[collectionType]}
			/>
		</>
	)
}

export const getServerSideProps = async (ctx: GetServerSidePropsContext) => {
	const collectionType = ctx.query.type as CollectionType

	if (!(collectionType in LIST_TITLES)) return { notFound: true as const }

	let redirectUrl: string | null = null

	try {
		const itemsList = await getSpecificCollectionPage(
			ctx.query.uid as string | undefined,
			collectionType,
			getUserIdFromRequest(ctx),
			url => {
				redirectUrl = url
			}
		)

		if (redirectUrl) {
			return { redirect: { destination: redirectUrl, permanent: false } }
		}

		return { props: { collectionType, itemsList } }
	} catch {
		return { props: { collectionType, itemsList: null } }
	}
}

export default SpecificCollectionPage
