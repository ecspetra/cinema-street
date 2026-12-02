import { FC, useEffect, useState } from 'react'
import classNames from 'classnames'
import Title from '@/app/components/UI/Title/Title'
import Button from '@/app/components/UI/Button'
import Loader from '@/components/Loader'
import EmptyList from '@/components/List/EmptyList'
import ItemCard from '@/components/List/ItemCard'
import ItemsListSort from '@/components/List/ItemsListSort'
import useItemsList from '@/components/List/hooks/useItemsList'
import { UserCollections } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

type PropsType = {
	itemsList: IItemCard[]
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
		| UserCollections.basic
	isMoreDataAvailable: boolean
	urlToFetchItems: string
	title?: string
	isSortable?: boolean
	// The first card is shown larger
	isFeatured?: boolean
}

const getSortValue = (url: string) =>
	new URL(url).searchParams.get('sort_by') ?? ''

const withSortValue = (url: string, sortValue: string) => {
	const sortedUrl = new URL(url)
	sortedUrl.searchParams.set('sort_by', sortValue)
	// Keep the page placeholder readable for getResultsByPage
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
	const sortType =
		collectionType === UserCollections.tv ? 'tv' : ('movie' as const)

	// A new search or filter starts with its own sort order
	useEffect(() => setSortValue(null), [urlToFetchItems])

	if (!items.length && !isLoading) {
		return <EmptyList title={title} />
	}

	return (
		<section className='section'>
			{(title || isSortable) && (
				<div className='flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-5'>
					{title && <Title className='!mb-0'>{title}</Title>}
					{isSortable && (
						<ItemsListSort
							type={sortType}
							value={sortValue ?? getSortValue(urlToFetchItems)}
							onChange={setSortValue}
						/>
					)}
				</div>
			)}
			<div className={classNames('card-grid', isFeatured && 'card-grid--featured')}>
				{items.map(item => (
					<ItemCard key={item.id} item={item} collectionType={collectionType} />
				))}
			</div>
			{isLoading && <Loader type='static' className='my-4' />}
			{hasMore && !isLoading && (
				<Button className='mx-auto' context='empty' onClick={showMore}>
					Show more
				</Button>
			)}
		</section>
	)
}

export default ItemsListWrap
