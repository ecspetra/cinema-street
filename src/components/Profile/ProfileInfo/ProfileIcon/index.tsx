import { FC } from 'react'
import Image from '@/components/Images/Image'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import FileInputField from '@/app/components/UI/Input/InputField/FileInputField'
import ProgressBar from '@/app/components/UI/ProgressBar'
import FormActions from '@/app/components/UI/FormActions'
import useUploadProfileImage from '@/hooks/useUploadProfileImage'

type PropsType = {
	photoURL: string
	isCurrentUserProfile: boolean
	alt?: string
}

const ProfileIcon: FC<PropsType> = ({
	photoURL,
	isCurrentUserProfile,
	alt,
}) => {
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
					<FormActions
						className='!mt-0 !flex-col [&>*]:!w-full'
						submitLabel='Save changes'
						isLoading={isSaving}
						onSubmit={saveProfileImage}
						onCancel={cancelChanges}
					/>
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
