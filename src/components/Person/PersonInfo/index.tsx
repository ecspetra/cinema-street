import { FC, useState } from 'react'
import classNames from 'classnames'
import {
	faCalendarCheck,
	faFlag,
	faUser,
} from '@fortawesome/free-solid-svg-icons'
import Button from '@/app/components/UI/Button'
import ItemCollectionButton from '@/app/components/UI/Button/ItemCollectionButton'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import ImagesList from '@/components/Images/ImagesList'
import DetailsList, { IDetailsItem } from '@/components/Details/DetailsList'
import Screen from '@/components/Screen'
import ScreenFacts from '@/components/Screen/ScreenFacts'
import { getPersonGender } from '@/handlers/getPersonGender'
import { formatDate } from '@/handlers/formatters'
import { getTmdbImageUrl } from '@/constants/images'
import { UserCollections } from '@/constants/enum'
import { IPersonImage, IPersonInfo } from '../../../../interfaces'

const LONG_BIOGRAPHY_LENGTH = 600

type PropsType = {
	personInfo: IPersonInfo
	personImages: IPersonImage[]
	backdropPath?: string
}

const PersonInfo: FC<PropsType> = ({
	personInfo,
	personImages,
	backdropPath,
}) => {
	const [isBiographyOpen, setIsBiographyOpen] = useState<boolean>(false)
	const {
		profile_path,
		name,
		biography,
		known_for_department,
		place_of_birth,
		birthday,
		deathday,
		gender,
	} = personInfo
	const isLongBiography = (biography ?? '').length > LONG_BIOGRAPHY_LENGTH

	const details: IDetailsItem[] = [
		{ icon: faFlag, title: 'Place of birth:', text: place_of_birth },
		{
			icon: faCalendarCheck,
			title: 'Date of birth:',
			text: formatDate(birthday, 'Do MMM YYYY'),
		},
		...(deathday
			? [
					{
						icon: faCalendarCheck,
						title: 'Date of death:',
						text: formatDate(deathday, 'Do MMM YYYY'),
					},
			  ]
			: []),
		{ icon: faUser, title: 'Gender:', text: getPersonGender(gender) },
	]

	const tabs = [
		{
			id: 'biography',
			label: 'Biography',
			content: (
				<>
					<p
						className={classNames(
							'max-w-[75ch] text-white/90 whitespace-pre-line',
							isLongBiography &&
								!isBiographyOpen &&
								'line-clamp-6'
						)}
					>
						{biography || 'No biography yet.'}
					</p>
					{isLongBiography && (
						<Button
							context='text'
							className='mt-3'
							onClick={() => setIsBiographyOpen(!isBiographyOpen)}
							ariaExpanded={isBiographyOpen}
						>
							{isBiographyOpen ? 'Show less' : 'Read more'}
						</Button>
					)}
				</>
			),
		},
		{
			id: 'details',
			label: 'Details',
			content: <DetailsList itemsList={details} className='!mb-0' />,
		},
	]

	return (
		<>
			<Screen
				backdropSrc={getTmdbImageUrl(backdropPath, 'backdrop')}
				posterSrc={
					getTmdbImageUrl(profile_path, 'card') ||
					defaultUserImage.src
				}
				posterAlt={`Photo of ${name}`}
				title={name}
				facts={
					<ScreenFacts
						items={[
							known_for_department,
							formatDate(birthday),
							place_of_birth,
						]}
					/>
				}
				actions={
					<ItemCollectionButton
						item={personInfo}
						collectionType={UserCollections.person}
					/>
				}
				tabs={tabs}
			/>
			<ImagesList images={personImages} isPersonImages />
		</>
	)
}

export default PersonInfo
