import { FC } from 'react'
import Link from 'next/link'
import classNames from 'classnames'
import Image from '@/components/Images/Image'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import { getProfileLink } from '@/constants/paths'

type PropsType = {
	photoURL: string
	isLinkToProfile?: boolean
	userId?: string
	alt?: string
	size?: 'sm' | 'md'
	className?: string
}

const SIZE_CLASS_NAMES = {
	sm: '!w-8 !h-8',
	md: '!w-8 !h-8 md:!w-10 md:!h-10',
}

const ProfileIconSmall: FC<PropsType> = ({
	photoURL,
	isLinkToProfile = false,
	userId,
	alt = '',
	size = 'md',
	className,
}) => {
	const profileIcon = (
		<Image
			className={classNames(
				'!aspect-square !rounded-full flex-none mr-3',
				SIZE_CLASS_NAMES[size],
				className
			)}
			src={photoURL}
			alt={alt}
			defaultImage={defaultUserImage}
		/>
	)

	if (!isLinkToProfile || !userId) return profileIcon

	return (
		<Link
			href={getProfileLink(userId)}
			aria-label={alt ? `${alt}'s profile` : 'Profile'}
			className='flex-none rounded-full'
		>
			{profileIcon}
		</Link>
	)
}

export default ProfileIconSmall
