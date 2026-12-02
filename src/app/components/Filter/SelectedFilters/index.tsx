import { FC } from 'react'
import Tag from '@/components/Tag'
import Title from '@/app/components/UI/Title/Title'
import Button from '@/app/components/UI/Button'
import { IItemCountry, ITag } from '../../../../../interfaces'
import {
	FilterField,
	FilterFormData,
	isTagField,
} from '@/hooks/useFilterReducer'

type PropsType = {
	formData: FilterFormData
	onRemove: (field: FilterField, tag?: ITag) => void
	onReset: () => void
	countryList: IItemCountry[]
}

const SelectedFilters: FC<PropsType> = ({
	formData,
	onRemove,
	onReset,
	countryList,
}) => {
	const fields = Object.keys(formData) as FilterField[]

	if (!fields.length) return null

	const getValueLabel = (field: FilterField, value: string) =>
		field === 'with_origin_country'
			? countryList.find(country => country.iso_3166_1 === value)
					?.english_name ?? value
			: value

	return (
		<div className='mb-6 p-4 bg-gray-900 rounded-lg'>
			<div className='flex justify-between items-center mb-4'>
				<Title variant='h3' className='!mb-0 mr-2'>
					Selected filters
				</Title>
				<Button
					context='text'
					onClick={onReset}
					className='min-h-[36px]'
				>
					Reset
				</Button>
			</div>
			<div className='flex flex-wrap'>
				{fields.flatMap(field => {
					if (isTagField(field)) {
						return (formData[field] ?? []).map(tag => (
							<Tag
								key={`${field}-${tag.id}`}
								tag={tag}
								isRemovable
								onClick={() => onRemove(field, tag)}
							/>
						))
					}

					const value = formData[field] ?? ''

					return (
						<Tag
							key={field}
							tag={{ name: getValueLabel(field, value) }}
							isRemovable
							onClick={() => onRemove(field)}
						/>
					)
				})}
			</div>
		</div>
	)
}

export default SelectedFilters
