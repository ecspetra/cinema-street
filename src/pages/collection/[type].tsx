import { NextPageContext } from 'next'
import { parseCookies } from '@/handlers/handleCookies'
import SpecificCollectionItemsList from '../../components/Collection/SpecificCollectionItemsList'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useAuth } from '@/context/AuthProvider'
import TopBanner from '@/components/TopBanner'
import { COLLECTION_PAGE_TOP_BANNER_IMAGE } from '@/constants/images'
import { IFetchedResult, IItemCard } from '../../../interfaces'
import { UserCollections } from '@/constants/enum'
import { getSpecificCollectionPage } from '@/handlers/getSpecificCollectionPage'
import Loader from '@/components/Loader'
import ErrorScreen from '@/app/components/UI/Error/ErrorScreen'

const SpecificCollectionPage = ({
	specificCollectionPageProps,
}: {
	specificCollectionPageProps: IFetchedResult<IItemCard>
}) => {
	const [itemsList, setItemsList] =
		useState<IFetchedResult<IItemCard> | null>(null)
	const [isFailed, setIsFailed] = useState<boolean>(false)
	const router = useRouter()
	const { userId } = useAuth()
	const listTitles: Record<string, string> = {
		[UserCollections.movie]: 'Movies from your collection',
		[UserCollections.tv]: 'TV shows from your collection',
		[UserCollections.person]: 'Persons from your collection',
	}
	const listTitle =
		listTitles[router.query.type as string] ?? 'Your collection'
	const collectionType = router.query.type as
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person

	useEffect(() => {
		const getCollectionItemsList = async () => {
			const userIdFromUrl = router.query.uid as string

			let isRedirecting = false

			const collectionItemsList = await getSpecificCollectionPage(
				userIdFromUrl,
				collectionType,
				userId,
				url => {
					isRedirecting = true
					router.push(url)
				}
			)

			if (collectionItemsList) {
				setItemsList(collectionItemsList as IFetchedResult<IItemCard>)
			} else if (!isRedirecting) {
				setIsFailed(true)
			}
		}

		if (!specificCollectionPageProps) {
			getCollectionItemsList()
		} else setItemsList(specificCollectionPageProps)
	}, [specificCollectionPageProps])

	if (!itemsList) {
		return isFailed ? (
			<ErrorScreen title='Something went wrong' text='No data found' />
		) : (
			<Loader className='bg-transparent' />
		)
	}

	return (
		<>
			<TopBanner imageSrc={COLLECTION_PAGE_TOP_BANNER_IMAGE} />
			<SpecificCollectionItemsList
				collectionType={collectionType}
				items={itemsList ? itemsList.items : []}
				isMoreDataAvailable={
					itemsList ? itemsList.isMoreDataAvailable : false
				}
				title={listTitle}
			/>
		</>
	)
}

export const getServerSideProps = async (ctx: NextPageContext) => {
	const userIdFromUrl = ctx.query.uid as string
	const collectionType = ctx.query.type as
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person

	const cookies = await parseCookies(ctx.req!)
	const userId = cookies.uid
	let redirectUrl: string | null = null
	let collectionItemsList = null

	try {
		collectionItemsList = await getSpecificCollectionPage(
			userIdFromUrl,
			collectionType,
			userId,
			url => {
				redirectUrl = url
			}
		)
	} catch (error) {
		// Fall back to client-side fetching, which shows an error screen
		collectionItemsList = null
	}

	if (redirectUrl) {
		return { redirect: { destination: redirectUrl, permanent: false } }
	}

	return {
		props: {
			specificCollectionPageProps: collectionItemsList,
		},
	}
}

export default SpecificCollectionPage
