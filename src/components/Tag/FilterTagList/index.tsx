import { FC, useEffect, useState } from 'react'
import Tag from '@/components/Tag'
import Title from '@/app/components/UI/Title/Title'
import { getAllGenres } from '@/handlers/getAllGenres'
import { UserCollections } from '@/constants/enum'
import { ITag } from '../../../../interfaces'

type PropsType = {
	selectedTags: ITag[]
	onToggle: (tag: ITag, isSelected: boolean) => void
	type: UserCollections.movie | UserCollections.tv
}

const FilterTagList: FC<PropsType> = ({ selectedTags, onToggle, type }) => {
	const [genres, setGenres] = useState<ITag[]>([])

	useEffect(() => {
		let isCurrent = true

		getAllGenres(type)
			.then(list => isCurrent && setGenres(list))
			.catch(() => isCurrent && setGenres([]))

		return () => {
			isCurrent = false
		}
	}, [type])

	return (
		<fieldset className='mb-5'>
			<legend>
				<Title variant='h3'>With genres</Title>
			</legend>
			<div className='flex flex-wrap'>
				{genres.map(genre => {
					const isSelected = selectedTags.some(tag => tag.id === genre.id)

					return (
						<Tag
							key={genre.id}
							tag={genre}
							isSelected={isSelected}
							onClick={() => onToggle(genre, isSelected)}
						/>
					)
				})}
			</div>
		</fieldset>
	)
}

export default FilterTagList
