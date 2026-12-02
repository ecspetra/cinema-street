import ListPage from '@/components/ListPage'
import { UserCollections } from '@/constants/enum'
import { MOVIE_LIST_TOP_BANNER_IMAGE } from '@/constants/images'
import { URL_TO_SEARCH_LIST_ITEMS } from '@/constants/linksToFetch'
import { getListPageProps, ListPageProps } from '@/handlers/getListPageProps'

const DEFAULT_URL = URL_TO_SEARCH_LIST_ITEMS.replace('{type}', UserCollections.movie)

const MovieListPage = ({ itemsList }: ListPageProps) => (
	<ListPage
		itemsList={itemsList}
		collectionType={UserCollections.movie}
		defaultUrlToFetch={DEFAULT_URL}
		title='Movies'
		searchLabel='Search movie'
		heroImagePath={MOVIE_LIST_TOP_BANNER_IMAGE}
		filterFields={[
			'primary_release_year',
			'vote_average.lte',
			'with_origin_country',
			'with_people',
			'with_companies',
			'with_keywords',
			'with_genres',
		]}
	/>
)

export const getServerSideProps = () => getListPageProps(DEFAULT_URL)

export default MovieListPage
