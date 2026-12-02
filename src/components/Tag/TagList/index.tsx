import { FC } from 'react'
import Tag from '@/components/Tag'
import Title from '@/app/components/UI/Title/Title'
import EmptyList from '@/components/List/EmptyList'
import Button from '@/app/components/UI/Button'
import Loader from '@/components/Loader'
import useTagList from '@/components/Tag/hooks/useTagList'
import { ITag } from '../../../../interfaces'

type PropsType = {
	tags: ITag[]
	title?: string
	className?: string
	isEditTags?: boolean
	onFormClose?: (isOpen: boolean) => void
}

const TagList: FC<PropsType> = ({
	tags,
	title = '',
	className,
	isEditTags = false,
	onFormClose,
}) => {
	const {
		itemsList,
		isSaving,
		isTagSelected,
		toggleTag,
		saveChanges,
		closeEditTagsForm,
	} = useTagList(tags, isEditTags, onFormClose)

	if (!itemsList.length && !isEditTags) {
		return (
			<EmptyList
				title={title}
				variant='h3'
				text='No genres yet'
				className={className}
			/>
		)
	}

	return (
		<div className={className}>
			{title && <Title variant='h3'>{title}</Title>}
			<div className='flex flex-wrap'>
				{itemsList.map(item => (
					<Tag
						key={item.id ?? item.name}
						tag={item}
						isSelected={isEditTags && isTagSelected(item)}
						onClick={isEditTags ? toggleTag : undefined}
					/>
				))}
			</div>
			{isEditTags && (
				<div className='w-full flex flex-col sm:flex-row gap-2 mt-5'>
					<Button onClick={saveChanges} disabled={isSaving}>
						{isSaving ? <Loader type='static' /> : 'Save'}
					</Button>
					<Button context='filledDark' onClick={closeEditTagsForm}>
						Cancel
					</Button>
				</div>
			)}
		</div>
	)
}

export default TagList
