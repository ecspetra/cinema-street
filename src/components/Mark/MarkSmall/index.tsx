import { FC, useEffect, useState } from 'react'
import classNames from 'classnames'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useAuth } from '@/context/AuthProvider'
import { getMarkForMovieOrTVShow } from '@/firebase/handlers/markHandlers/getMarkForMovieOrTVShow'
import { UserCollections } from '@/constants/enum'

type PropsType = {
	markedItemId: number
	collectionType: UserCollections.movie | UserCollections.tv
	className?: string
}

// The signed-in user's mark, shown on a poster
const MarkSmall: FC<PropsType> = ({ markedItemId, collectionType, className }) => {
	const [markValue, setMarkValue] = useState<number | null>(null)
	const { userId } = useAuth()

	useEffect(() => {
		setMarkValue(null)
		if (!userId) return

		let isCurrent = true

		getMarkForMovieOrTVShow(userId, { markedItemId, collectionType })
			.then(mark => isCurrent && setMarkValue(mark?.data.markValue ?? null))
			.catch(() => {})

		return () => {
			isCurrent = false
		}
	}, [userId, markedItemId, collectionType])

	if (markValue === null) return null

	return (
		<div
			aria-label={`Your mark: ${markValue}`}
			className={classNames(
				'flex justify-center items-center bg-black/80 border border-white/40 rounded-full w-11 h-11 md:w-12 md:h-12 z-10 text-coral text-sm',
				className
			)}
		>
			<FontAwesomeIcon icon={faStar} />
			<span className='ml-1 font-semibold'>{markValue}</span>
		</div>
	)
}

export default MarkSmall
