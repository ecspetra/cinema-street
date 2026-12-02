import ListPage from '@/components/ListPage'
import { UserCollections } from '@/constants/enum'
import { PERSON_LIST_TOP_BANNER_IMAGE } from '@/constants/images'
import { URL_TO_FETCH_PERSON_LIST } from '@/constants/linksToFetch'
import { getListPageProps, ListPageProps } from '@/handlers/getListPageProps'

const PersonListPage = ({ itemsList }: ListPageProps) => (
	<ListPage
		itemsList={itemsList}
		collectionType={UserCollections.person}
		defaultUrlToFetch={URL_TO_FETCH_PERSON_LIST}
		title='Persons'
		searchLabel='Search person'
		heroImagePath={PERSON_LIST_TOP_BANNER_IMAGE}
	/>
)

export const getServerSideProps = () =>
	getListPageProps(URL_TO_FETCH_PERSON_LIST)

export default PersonListPage
