import { FC } from 'react'
import { faAt, faCalendarCheck, faFlag } from '@fortawesome/free-solid-svg-icons'
import Title from '@/app/components/UI/Title/Title'
import DetailsList, {
	formatDetailsDate,
	IDetailsItem,
} from '@/components/Details/DetailsList'
import { IUser } from '../../../../interfaces'

type PropsType = {
	userInfo: IUser
}

const ProfileInfo: FC<PropsType> = ({ userInfo }) => {
	const details: IDetailsItem[] = [
		{ icon: faAt, title: 'Email:', text: userInfo.email },
		{
			icon: faCalendarCheck,
			title: 'Date of birth:',
			text: formatDetailsDate(userInfo.dateOfBirth),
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
