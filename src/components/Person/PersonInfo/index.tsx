import { FC, useState } from 'react'
import classNames from 'classnames'
import moment from 'moment'
import {
	faCalendarCheck,
	faFlag,
	faUser,
} from '@fortawesome/free-solid-svg-icons'
import Button from '@/app/components/UI/Button'
import CollectionButton from '@/app/components/UI/Button/CollectionButton'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import ImagesList from '@/components/Images/ImagesList'
import DetailsList, {
	formatDetailsDate,
	IDetailsItem,
} from '@/components/Details/DetailsList'
import Screen from '@/components/Screen'
import ScreenFacts from '@/components/Screen/ScreenFacts'
import { useCollectionButton } from '@/hooks/useCollectionButton'
import { getPersonGender } from '@/handlers/getPersonGender'
import { CARD_IMAGE_SRC, ORIGINAL_IMAGE_SRC } from '@/constants/images'
import { UserCollections } from '@/constants/enum'
import { IPersonImage, IPersonInfo } from '../../../../interfaces'

// Longer biographies are clamped so the screen keeps its height
const LONG_BIOGRAPHY_LENGTH = 600

type PropsType = {
	personInfo: IPersonInfo
	personImages: IPersonImage[]
	// Still from one of the person's films, used behind the screen
	backdropPath?: string
}

const PersonInfo: FC<PropsType> = ({ personInfo, personImages, backdropPath }) => {
	const { isLoadingCollection, isCollectionItem, onToggle } =
		useCollectionButton(personInfo, UserCollections.person)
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

	const details: IDetailsItem[] = [
		{ icon: faFlag, title: 'Place of birth:', text: place_of_birth },
		{
			icon: faCalendarCheck,
			title: 'Date of birth:',
			text: formatDetailsDate(birthday),
		},
		...(deathday
			? [
					{
						icon: faCalendarCheck,
						title: 'Date of death:',
						text: formatDetailsDate(deathday),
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
							!isBiographyOpen && 'line-clamp-6'
						)}
					>
						{biography || 'No biography yet.'}
					</p>
					{(biography ?? '').length > LONG_BIOGRAPHY_LENGTH && (
						<Button
							context='text'
							className='mt-3 min-h-[36px]'
							onClick={() => setIsBiographyOpen(!isBiographyOpen)}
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
				backdropSrc={
					backdropPath
						? ORIGINAL_IMAGE_SRC.replace('{imageSrc}', backdropPath)
						: ''
				}
				posterSrc={
					profile_path
						? CARD_IMAGE_SRC.replace('{imageSrc}', profile_path)
						: defaultUserImage.src
				}
				posterAlt={`Photo of ${name}`}
				title={name}
				facts={
					<ScreenFacts
						items={[
							known_for_department,
							birthday && moment(birthday).format('D MMM YYYY'),
							place_of_birth,
						]}
					/>
				}
				actions={
					<CollectionButton
						className='!w-auto'
						isLoadingCollection={isLoadingCollection}
						isCollectionItem={isCollectionItem}
						onClick={onToggle}
					/>
				}
				tabs={tabs}
			/>
			<ImagesList images={personImages} isPersonImages />
		</>
	)
}

export default PersonInfo
