import { FC, FormEvent, useEffect, useState } from 'react'
import classNames from 'classnames'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSliders } from '@fortawesome/free-solid-svg-icons'
import Title from '@/app/components/UI/Title/Title'
import Button from '@/app/components/UI/Button'
import Select from '@/app/components/UI/Input/Select'
import Search from '@/app/components/UI/Search'
import FilterTagList from '@/components/Tag/FilterTagList'
import SelectedFilters from '@/app/components/Filter/SelectedFilters'
import {
	FilterFields,
	FilterUrlToSearchMap,
	UserCollections,
} from '@/constants/enum'
import useFilterReducer, { FilterField } from '@/hooks/useFilterReducer'
import { getCountriesList } from '@/app/components/Filter/handlers/getCountriesList'
import { getFilterQuery } from '@/app/components/Filter/handlers/getFilterQuery'
import { getSelectOptions } from '@/app/components/Filter/handlers/getSelectOptions'
import { IItemCountry } from '../../../../interfaces'

type PropsType = {
	onApplyFilter: (url: string) => void
	collectionType: UserCollections.movie | UserCollections.tv
	fields: FilterField[]
	defaultUrl: string
}

const Filter: FC<PropsType> = ({
	onApplyFilter,
	collectionType,
	fields,
	defaultUrl,
}) => {
	const [state, dispatch] = useFilterReducer()
	const [countryList, setCountryList] = useState<IItemCountry[]>([])
	// The form is long, so phones show it on request
	const [isOpen, setIsOpen] = useState<boolean>(false)
	const formId = `${collectionType}-filter`
	const hasCountryField = fields.includes('with_origin_country')

	useEffect(() => {
		if (!hasCountryField) return

		let isCurrent = true

		getCountriesList()
			.then(countries => isCurrent && setCountryList(countries))
			.catch(() => isCurrent && setCountryList([]))

		return () => {
			isCurrent = false
		}
	}, [hasCountryField])

	const handleResetFilter = () => {
		dispatch({ type: 'RESET' })
		onApplyFilter(defaultUrl)
	}

	const handleSubmit = (event: FormEvent) => {
		event.preventDefault()
		onApplyFilter(defaultUrl + getFilterQuery(state))
	}

	const renderField = (field: FilterField) => {
		switch (field) {
			case 'primary_release_year':
			case 'first_air_date_year':
			case 'vote_average.lte':
				return (
					<Select
						key={field}
						id={`${formId}-${field}`}
						label={FilterFields[field]}
						options={getSelectOptions(field)}
						value={state[field] ?? ''}
						onChange={value =>
							dispatch({ type: 'SET_VALUE', field, value })
						}
					/>
				)
			case 'with_origin_country':
				return (
					<Select
						key={field}
						id={`${formId}-${field}`}
						label={FilterFields[field]}
						options={countryList.map(country => ({
							value: country.iso_3166_1,
							label: country.english_name,
						}))}
						placeholder={countryList.length ? 'Select' : 'Loading...'}
						value={state[field] ?? ''}
						onChange={value =>
							dispatch({ type: 'SET_VALUE', field, value })
						}
					/>
				)
			case 'with_people':
			case 'with_companies':
			case 'with_keywords':
				return (
					<Search
						key={field}
						name={`${formId}-${field}`}
						label={FilterFields[field]}
						urlToFetch={FilterUrlToSearchMap[field]}
						onSelectItem={tag =>
							dispatch({ type: 'ADD_TAG', field, tag })
						}
					/>
				)
			case 'with_genres':
				return null
		}
	}

	return (
		<section className='section'>
			<div className='flex justify-between items-center gap-4 mb-5'>
				<Title className='!mb-0'>Filter</Title>
				<Button
					context='empty'
					className='!w-auto md:!hidden'
					onClick={() => setIsOpen(!isOpen)}
					ariaExpanded={isOpen}
				>
					<FontAwesomeIcon icon={faSliders} className='mr-2' />
					{isOpen ? 'Hide filters' : 'Show filters'}
				</Button>
			</div>
			<form
				id={formId}
				onSubmit={handleSubmit}
				className={classNames(!isOpen && 'hidden md:block')}
			>
				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6'>
					{fields.map(renderField)}
				</div>
				{fields.includes('with_genres') && (
					<FilterTagList
						selectedTags={state.with_genres ?? []}
						onToggle={(tag, isSelected) =>
							dispatch({
								type: isSelected ? 'REMOVE_TAG' : 'ADD_TAG',
								field: 'with_genres',
								tag,
							})
						}
						type={collectionType}
					/>
				)}
				<SelectedFilters
					formData={state}
					onRemove={(field, tag) =>
						dispatch({ type: 'REMOVE_TAG', field, tag })
					}
					onReset={handleResetFilter}
					countryList={countryList}
				/>
				<Button type='submit' className='mx-auto'>
					Apply
				</Button>
			</form>
		</section>
	)
}

export default Filter
