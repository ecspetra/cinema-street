import { ChangeEvent, useEffect, useState } from 'react'
import {
	getDownloadURL,
	getStorage,
	ref,
	uploadBytesResumable,
} from 'firebase/storage'
import { useModal } from '@/context/ModalProvider'
import {
	showErrorNotification,
	showSuccessNotification,
} from '@/handlers/handleModals'
import { auth } from '@/firebase/config'
import { updateUserProfileIcon } from '@/firebase/handlers/profileHandlers/updateUserProfileIcon'

const MAX_FILE_SIZE = 1024 * 1024

const uploadImage = async (
	file: File,
	onProgress: (progress: number) => void
): Promise<string> => {
	const userId = auth.currentUser?.uid
	if (!userId) throw new Error('Not signed in')

	// Namespaced by user and time so uploads never overwrite each other
	const storageRef = ref(getStorage(), `images/${userId}/${Date.now()}-${file.name}`)
	const uploadTask = uploadBytesResumable(storageRef, file)

	uploadTask.on('state_changed', snapshot => {
		onProgress((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
	})

	await uploadTask
	return getDownloadURL(storageRef)
}

// Uploads a new profile photo and saves it once the user confirms
const useUploadProfileImage = (photoURL: string) => {
	const [imageSrc, setImageSrc] = useState<string>(photoURL)
	const [error, setError] = useState<string>('')
	const [uploadProgress, setUploadProgress] = useState<number>(0)
	const [isSaving, setIsSaving] = useState<boolean>(false)
	const { showModal } = useModal()

	useEffect(() => {
		setImageSrc(photoURL)
		setUploadProgress(0)
	}, [photoURL])

	const changeProfileImage = async (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0]
		// Lets the same file be picked again after an error
		event.target.value = ''

		if (!file) return

		if (file.size > MAX_FILE_SIZE) {
			setError('The file size should not exceed 1MB')
			return
		}

		setError('')
		setUploadProgress(0)

		try {
			setImageSrc(await uploadImage(file, setUploadProgress))
			setUploadProgress(100)
		} catch {
			setUploadProgress(0)
			setError('Error uploading image')
		}
	}

	const saveProfileImage = async () => {
		setIsSaving(true)

		try {
			await updateUserProfileIcon(imageSrc)
			setUploadProgress(0)
			showSuccessNotification(showModal, 'Your profile was successfully updated')
		} catch {
			showErrorNotification(showModal)
		} finally {
			setIsSaving(false)
		}
	}

	const cancelChanges = () => {
		setImageSrc(photoURL)
		setUploadProgress(0)
	}

	return {
		imageSrc,
		error,
		uploadProgress,
		isUploading: uploadProgress > 0 && uploadProgress < 100,
		isShowSaveButton: uploadProgress === 100 && imageSrc !== photoURL,
		isSaving,
		changeProfileImage,
		saveProfileImage,
		cancelChanges,
	}
}

export default useUploadProfileImage
