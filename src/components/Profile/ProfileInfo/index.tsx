import { FC } from 'react'
import {
	faAt,
	faCalendarCheck,
	faFlag,
} from '@fortawesome/free-solid-svg-icons'
import Title from '@/app/components/UI/Title/Title'
import DetailsList, { IDetailsItem } from '@/components/Details/DetailsList'
import { formatDate } from '@/handlers/formatters'
import { IUser } from '../../../../interfaces'

type PropsType = {
	userInfo: IUser
	// Shown only on the signed-in user's own profile; never stored in the database
	email?: string
}

const ProfileInfo: FC<PropsType> = ({ userInfo, email }) => {
	const details: IDetailsItem[] = [
		...(email ? [{ icon: faAt, title: 'Email:', text: email }] : []),
		{
			icon: faCalendarCheck,
			title: 'Date of birth:',
			text: formatDate(userInfo.dateOfBirth, 'Do MMM YYYY'),
		},
		{ icon: faFlag, title: 'Country:', text: userInfo.country },
	]

	return (
		<div className='w-full'>
			<Title className='!text-3xl md:!text-6xl text-center md:text-left'>
				{userInfo.displayName}
			</Title>
			<DetailsList itemsList={details} className='!mb-8' />
			<div className='mb-8'>
				<Title variant='h3'>About</Title>
				<p className='whitespace-pre-line break-words'>
					{userInfo.about || 'No info yet'}
				</p>
			</div>
		</div>
	)
}

export default ProfileInfo
