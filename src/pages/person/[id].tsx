import { GetServerSidePropsContext } from 'next'
import PersonInfo from '@/components/Person/PersonInfo'
import ItemsListWrap from '@/components/List/ItemsListWrap'
import ErrorScreen from '@/app/components/UI/Error/ErrorScreen'
import { UserCollections } from '@/constants/enum'
import {
	getPersonPageData,
	getUrlToFetchItemsWithPerson,
	IPersonPageData,
} from '@/handlers/getPersonPageData'

type PropsType = { data: IPersonPageData | null }

const PersonPage = ({ data }: PropsType) => {
	if (!data) return <ErrorScreen />

	const { info, images, movies, tvShows } = data
	const personId = String(info.id)

	return (
		<div key={personId} className='contents'>
			<PersonInfo
				personInfo={info}
				personImages={images}
				backdropPath={
					[...movies.items, ...tvShows.items].find(
						item => item.backdrop_path
					)?.backdrop_path
				}
			/>
			<ItemsListWrap
				itemsList={movies.items}
				collectionType={UserCollections.movie}
				isMoreDataAvailable={movies.isMoreDataAvailable}
				urlToFetchItems={getUrlToFetchItemsWithPerson(
					UserCollections.movie,
					personId
				)}
				title={`Movies with ${info.name}`}
			/>
			<ItemsListWrap
				itemsList={tvShows.items}
				collectionType={UserCollections.tv}
				isMoreDataAvailable={tvShows.isMoreDataAvailable}
				urlToFetchItems={getUrlToFetchItemsWithPerson(
					UserCollections.tv,
					personId
				)}
				title={`TV shows with ${info.name}`}
			/>
		</div>
	)
}

export const getServerSideProps = async (ctx: GetServerSidePropsContext) => {
	const personId = String(ctx.query.id)

	if (!/^\d+$/.test(personId)) return { notFound: true as const }

	try {
		return { props: { data: await getPersonPageData(personId) } }
	} catch {
		return { props: { data: null } }
	}
}

export default PersonPage
