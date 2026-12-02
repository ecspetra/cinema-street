import { useEffect, useRef, useState } from 'react'
import { ITag } from '../../../../interfaces'
import { useModal } from '@/context/ModalProvider'
import { updateUserProfileGenres } from '@/firebase/handlers/profileHandlers/updateUserProfileGenres'
import {
	showErrorNotification,
	showSuccessNotification,
} from '@/handlers/handleModals'
import { getAllGenres } from '@/handlers/getAllGenres'

// Shows a user's favourite genres and, in edit mode, every genre to pick from
const useTagList = (
	tags: ITag[],
	isEditTags: boolean,
	onFormClose?: (isOpen: boolean) => void
) => {
	const [allGenres, setAllGenres] = useState<ITag[]>([])
	const [selectedTags, setSelectedTags] = useState<ITag[]>(tags)
	const [isSaving, setIsSaving] = useState<boolean>(false)
	const { showModal } = useModal()
	// Read when editing starts, so a re-render does not undo the selection
	const tagsRef = useRef<ITag[]>(tags)
	tagsRef.current = tags

	useEffect(() => {
		if (!isEditTags) return

		let isCurrent = true
		setSelectedTags(tagsRef.current)

		getAllGenres('all')
			.then(genres => isCurrent && setAllGenres(genres))
			.catch(() => isCurrent && showErrorNotification(showModal))

		return () => {
			isCurrent = false
		}
	}, [isEditTags, showModal])

	const isTagSelected = (tag: ITag) =>
		selectedTags.some(item => item.id === tag.id)

	const toggleTag = (tag: ITag) => {
		setSelectedTags(prevTags =>
			prevTags.some(item => item.id === tag.id)
				? prevTags.filter(item => item.id !== tag.id)
				: [...prevTags, tag]
		)
	}

	const closeEditTagsForm = () => onFormClose?.(false)

	const saveChanges = async () => {
		setIsSaving(true)

		try {
			// Store only what is needed to show the tag
			await updateUserProfileGenres(
				selectedTags.map(({ id, name }) => ({ id, name }))
			)
			closeEditTagsForm()
			showSuccessNotification(
				showModal,
				'Your profile was successfully updated'
			)
		} catch {
			showErrorNotification(showModal)
		} finally {
			setIsSaving(false)
		}
	}

	return {
		itemsList: isEditTags ? allGenres : tags,
		isSaving,
		isTagSelected,
		toggleTag,
		saveChanges,
		closeEditTagsForm,
	}
}

export default useTagList
