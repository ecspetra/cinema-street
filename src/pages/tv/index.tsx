import ListPage from '@/components/ListPage'
import { UserCollections } from '@/constants/enum'
import { TV_LIST_TOP_BANNER_IMAGE } from '@/constants/images'
import { URL_TO_SEARCH_LIST_ITEMS } from '@/constants/linksToFetch'
import { getListPageProps, ListPageProps } from '@/handlers/getListPageProps'

const DEFAULT_URL = URL_TO_SEARCH_LIST_ITEMS.replace('{type}', UserCollections.tv)

const TVShowListPage = ({ itemsList }: ListPageProps) => (
	<ListPage
		itemsList={itemsList}
		collectionType={UserCollections.tv}
		defaultUrlToFetch={DEFAULT_URL}
		title='TV shows'
		searchLabel='Search TV shows'
		heroImagePath={TV_LIST_TOP_BANNER_IMAGE}
		filterFields={[
			'first_air_date_year',
			'vote_average.lte',
			'with_origin_country',
			'with_companies',
			'with_keywords',
			'with_genres',
		]}
	/>
)

export const getServerSideProps = () => getListPageProps(DEFAULT_URL)

export default TVShowListPage
