import { FC } from 'react'
import { useRouter } from 'next/router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBug } from '@fortawesome/free-solid-svg-icons'
import Title from '@/app/components/UI/Title/Title'
import Button from '@/app/components/UI/Button'

type PropsType = {
	title?: string
	text?: string
}

// Shown when a page's data could not be loaded
const ErrorScreen: FC<PropsType> = ({
	title = 'Something went wrong',
	text = 'The page could not be loaded. Please try again.',
}) => {
	const router = useRouter()

	return (
		<div className='w-full flex flex-col justify-center items-center flex-1 text-center py-16'>
			<FontAwesomeIcon icon={faBug} className='text-coral text-2xl mb-4' />
			<Title variant='h3'>{title}</Title>
			<p className='text-sm text-gray-500 mb-6'>{text}</p>
			<Button context='empty' onClick={() => router.replace(router.asPath)}>
				Try again
			</Button>
		</div>
	)
}

export default ErrorScreen
