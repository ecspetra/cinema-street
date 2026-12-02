import { FC, useState } from 'react'
import Filter from '@/app/components/Filter'
import Search from '@/app/components/UI/Search'
import ErrorScreen from '@/app/components/UI/Error/ErrorScreen'
import PageHero from '@/components/PageHero'
import ItemsListWrap from '@/components/List/ItemsListWrap'
import { UserCollections } from '@/constants/enum'
import { URL_TO_SEARCH } from '@/constants/linksToFetch'
import { FilterField } from '@/hooks/useFilterReducer'
import { IFetchedResult, IItemCard } from '../../../interfaces'

type PropsType = {
	itemsList: IFetchedResult<IItemCard> | null
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
	defaultUrlToFetch: string
	title: string
	searchLabel: string
	heroImagePath: string
	filterFields?: FilterField[]
}

// Movies, TV shows or persons with search, an optional filter and sorting
const ListPage: FC<PropsType> = ({
	itemsList,
	collectionType,
	defaultUrlToFetch,
	title,
	searchLabel,
	heroImagePath,
	filterFields,
}) => {
	const [urlToFetch, setUrlToFetch] = useState<string>(defaultUrlToFetch)
	const isDefaultList = urlToFetch === defaultUrlToFetch

	if (!itemsList) return <ErrorScreen />

	return (
		<>
			<PageHero imagePath={heroImagePath} title={title}>
				<Search
					collectionType={collectionType}
					name={`${collectionType}Search`}
					label={searchLabel}
					urlToFetch={URL_TO_SEARCH.replace('{fieldName}', collectionType)}
					defaultUrlToFetch={defaultUrlToFetch}
					onSearch={setUrlToFetch}
					isSearchApplied={!isDefaultList}
					isSearchFieldWrapped
				/>
			</PageHero>
			{filterFields && collectionType !== UserCollections.person && (
				<Filter
					collectionType={collectionType}
					onApplyFilter={setUrlToFetch}
					fields={filterFields}
					defaultUrl={defaultUrlToFetch}
				/>
			)}
			<ItemsListWrap
				itemsList={itemsList.items}
				collectionType={collectionType}
				isMoreDataAvailable={itemsList.isMoreDataAvailable}
				urlToFetchItems={urlToFetch}
				// TMDB search results cannot be sorted
				isSortable={!!filterFields && !urlToFetch.includes('/search/')}
			/>
		</>
	)
}

export default ListPage
