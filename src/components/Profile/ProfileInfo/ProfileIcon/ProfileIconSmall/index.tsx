import { FC } from 'react'
import Link from 'next/link'
import classNames from 'classnames'
import Image from '@/components/Images/Image'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import { PROFILE_PAGE } from '@/constants/paths'

type PropsType = {
	photoURL: string
	isLinkToProfile?: boolean
	userId?: string
	alt?: string
	className?: string
}

const ProfileIconSmall: FC<PropsType> = ({
	photoURL,
	isLinkToProfile = false,
	userId,
	alt = '',
	className,
}) => {
	const profileIcon = (
		<Image
			className={classNames(
				'aspect-square !w-8 !h-8 md:!w-10 md:!h-10 mr-3 !rounded-full flex-none',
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
			href={PROFILE_PAGE.replace('{userId}', userId)}
			aria-label={alt ? `${alt}'s profile` : 'Profile'}
			className='flex-none rounded-full'
		>
			{profileIcon}
		</Link>
	)
}

export default ProfileIconSmall
