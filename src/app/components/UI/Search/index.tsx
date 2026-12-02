import { FC } from 'react'
import { faXmark, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import InputField from '@/app/components/UI/Input/InputField'
import SearchList from '@/app/components/UI/Search/SearchList'
import Button from '@/app/components/UI/Button'
import Error from '@/app/components/UI/Error'
import { UserCollections } from '@/constants/enum'
import useSearchLogic from '@/hooks/useSearchLogic'
import { ITag } from '../../../../../interfaces'

type PropsType = {
	name: string
	label: string
	urlToFetch: string
	// Results link to movie, TV show or person pages; 'basic' results are
	// picked with onSelectItem instead
	collectionType?:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
		| UserCollections.basic
	// Wrapped searches submit the query and show results in the page list
	isSearchFieldWrapped?: boolean
	onSearch?: (url: string) => void
	onSelectItem?: (item: ITag) => void
	defaultUrlToFetch?: string
	isSearchApplied?: boolean
}

const Search: FC<PropsType> = ({
	name,
	label,
	urlToFetch,
	collectionType = UserCollections.basic,
	isSearchFieldWrapped = false,
	onSearch,
	onSelectItem,
	defaultUrlToFetch,
	isSearchApplied = false,
}) => {
	const {
		containerRef,
		urlToFetchWithSearchQuery,
		isSearching,
		searchQuery,
		results,
		error,
		isMoreDataAvailable,
		isOpen,
		handleInputChange,
		cancelSearch,
		resetSearch,
		handleSearch,
	} = useSearchLogic({ urlToFetch, onSearch, defaultUrlToFetch })
	const isShowClearButton = searchQuery.length > 0 || isSearchApplied

	const search = (
		<div ref={containerRef} className='relative'>
			<div className='relative h-16'>
				<InputField
					id={name}
					type='search'
					label={label}
					value={searchQuery}
					onChange={handleInputChange}
					icon={faMagnifyingGlass}
					placeholder='Search'
					autoComplete='off'
					additionalInputClassName={
						isSearchFieldWrapped
							? isShowClearButton
								? 'pr-[124px]'
								: 'pr-[72px]'
							: undefined
					}
				/>
				{isSearchFieldWrapped && (
					<div className='absolute top-1/2 -translate-y-1/2 right-2 md:right-4 flex justify-end items-center gap-2 md:gap-4'>
						<Button type='submit' context='text' className='px-2 min-h-[40px]'>
							Search
						</Button>
						{isShowClearButton && (
							<Button
								context='icon'
								onClick={cancelSearch}
								ariaLabel='Clear search'
							>
								<FontAwesomeIcon icon={faXmark} className='w-5 h-5' />
							</Button>
						)}
					</div>
				)}
			</div>
			{isOpen && (
				<SearchList
					collectionType={collectionType}
					itemsList={results}
					isMoreDataAvailable={isMoreDataAvailable}
					urlToFetch={urlToFetchWithSearchQuery}
					isSearching={isSearching}
					onSelectItem={item => {
						onSelectItem?.(item)
						resetSearch()
					}}
					onClose={resetSearch}
				/>
			)}
		</div>
	)

	if (!isSearchFieldWrapped) return search

	return (
		<form role='search' className='mb-4' onSubmit={handleSearch}>
			{search}
			{error && (
				<Error
					className='px-4 py-2 bg-rose-600/20 w-full rounded-md'
					error={error}
				/>
			)}
		</form>
	)
}

export default Search
