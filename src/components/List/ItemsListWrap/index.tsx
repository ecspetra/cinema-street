import { FC, useEffect, useState } from 'react'
import Section from '@/components/Section'
import EmptyList from '@/components/List/EmptyList'
import ItemCardGrid from '@/components/List/ItemCardGrid'
import ItemsListSort from '@/components/List/ItemsListSort'
import useItemsList from '@/components/List/hooks/useItemsList'
import { SearchCollectionType, UserCollections } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

type PropsType = {
	itemsList: IItemCard[]
	collectionType: SearchCollectionType
	isMoreDataAvailable: boolean
	urlToFetchItems: string
	title?: string
	isSortable?: boolean
	isFeatured?: boolean
}

const SORT_PARAM = 'sort_by'

const getSortValue = (url: string) =>
	new URL(url).searchParams.get(SORT_PARAM) ?? ''

const withSortValue = (url: string, sortValue: string) => {
	const sortedUrl = new URL(url)
	sortedUrl.searchParams.set(SORT_PARAM, sortValue)
	return decodeURI(sortedUrl.toString())
}

const ItemsListWrap: FC<PropsType> = ({
	itemsList,
	collectionType,
	isMoreDataAvailable,
	urlToFetchItems,
	title,
	isSortable = false,
	isFeatured = false,
}) => {
	const [sortValue, setSortValue] = useState<string | null>(null)
	const urlToFetch = sortValue
		? withSortValue(urlToFetchItems, sortValue)
		: urlToFetchItems
	const { items, hasMore, isLoading, showMore } = useItemsList(
		itemsList,
		isMoreDataAvailable,
		urlToFetch
	)

	useEffect(() => setSortValue(null), [urlToFetchItems])

	if (!items.length && !isLoading) return <EmptyList title={title} />

	return (
		<Section
			title={title}
			aside={
				isSortable && (
					<ItemsListSort
						type={
							collectionType === UserCollections.tv
								? UserCollections.tv
								: UserCollections.movie
						}
						value={sortValue ?? getSortValue(urlToFetchItems)}
						onChange={setSortValue}
					/>
				)
			}
		>
			<ItemCardGrid
				items={items}
				collectionType={collectionType}
				isLoading={isLoading}
				hasMore={hasMore}
				onShowMore={showMore}
				isFeatured={isFeatured}
			/>
		</Section>
	)
}

export default ItemsListWrap
