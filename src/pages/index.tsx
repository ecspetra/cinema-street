import { useState } from 'react'
import { getDiscoverUrl, getSearchUrl } from '@/constants/linksToFetch'
import HomePageSlider from '@/components/HomePageSlider'
import ItemsListWrap from '@/components/List/ItemsListWrap'
import Search from '@/app/components/UI/Search'
import Title from '@/app/components/UI/Title/Title'
import ErrorScreen from '@/app/components/UI/Error/ErrorScreen'
import { UserCollections } from '@/constants/enum'
import { getHomePageData, IHomePageData } from '@/handlers/getHomePageData'

const DEFAULT_URL = getDiscoverUrl(UserCollections.movie)
const SEARCH_URL = getSearchUrl('multi')

type PropsType = { data: IHomePageData | null }

const HomePage = ({ data }: PropsType) => {
	const [urlToFetch, setUrlToFetch] = useState<string>(DEFAULT_URL)
	const isDefaultList = urlToFetch === DEFAULT_URL
	const searchQuery = new URL(urlToFetch).searchParams.get('query')

	if (!data) return <ErrorScreen />

	return (
		<>
			<HomePageSlider itemsList={data.upcomingMovies} />
			<Title>
				{isDefaultList
					? 'Popular movies'
					: `Search results for '${searchQuery}'`}
			</Title>
			<Search
				collectionType={UserCollections.movie}
				name='defaultSearch'
				label='Search for movie, TV show or person'
				urlToFetch={SEARCH_URL}
				defaultUrlToFetch={DEFAULT_URL}
				onSearch={setUrlToFetch}
				isSearchFieldWrapped
				isSearchApplied={!isDefaultList}
			/>
			<ItemsListWrap
				itemsList={data.defaultMovies.items}
				collectionType={
					isDefaultList
						? UserCollections.movie
						: UserCollections.basic
				}
				isMoreDataAvailable={data.defaultMovies.isMoreDataAvailable}
				urlToFetchItems={urlToFetch}
				isFeatured={isDefaultList}
			/>
		</>
	)
}

export const getServerSideProps = async () => {
	try {
		return { props: { data: await getHomePageData() } }
	} catch {
		return { props: { data: null } }
	}
}

export default HomePage
