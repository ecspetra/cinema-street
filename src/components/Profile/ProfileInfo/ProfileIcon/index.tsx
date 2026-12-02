import { FC } from 'react'
import Image from '@/components/Images/Image'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import FileInputField from '@/app/components/UI/Input/InputField/FileInputField'
import ProgressBar from '@/app/components/UI/ProgressBar'
import Button from '@/app/components/UI/Button'
import Loader from '@/components/Loader'
import useUploadProfileImage from '@/hooks/useUploadProfileImage'

type PropsType = {
	photoURL: string
	isCurrentUserProfile: boolean
	alt?: string
}

const ProfileIcon: FC<PropsType> = ({ photoURL, isCurrentUserProfile, alt }) => {
	const {
		imageSrc,
		error,
		uploadProgress,
		isUploading,
		isShowSaveButton,
		isSaving,
		changeProfileImage,
		saveProfileImage,
		cancelChanges,
	} = useUploadProfileImage(photoURL)

	return (
		<div className='w-44 sm:w-[232px] mx-auto md:mx-0'>
			<Image
				className='!aspect-square !rounded-full mb-4'
				src={imageSrc}
				alt={alt}
				defaultImage={defaultUserImage}
			/>
			{isCurrentUserProfile &&
				(isShowSaveButton ? (
					<div className='flex flex-col gap-2'>
						<Button
							className='!w-full'
							onClick={saveProfileImage}
							disabled={isSaving}
						>
							{isSaving ? <Loader type='static' /> : 'Save changes'}
						</Button>
						<Button
							context='filledDark'
							className='!w-full'
							onClick={cancelChanges}
						>
							Cancel
						</Button>
					</div>
				) : (
					<FileInputField
						id='profileImage'
						error={error}
						onChange={changeProfileImage}
					/>
				))}
			{isUploading && <ProgressBar progress={uploadProgress} />}
		</div>
	)
}

export default ProfileIcon
