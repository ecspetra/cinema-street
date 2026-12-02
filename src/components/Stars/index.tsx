import { FC } from 'react'

type PropsType = {
	// TMDB rating from 0 to 10, shown on a five star scale
	rating: number
}

const Stars: FC<PropsType> = ({ rating }) => {
	return (
		<span
			role='img'
			aria-label={`Rated ${rating.toFixed(1)} out of 10`}
			className='relative inline-block whitespace-nowrap text-base leading-none tracking-[2px] text-white/25'
		>
			★★★★★
			<span
				className='absolute inset-y-0 left-0 overflow-hidden text-white'
				style={{ width: `${rating * 10}%` }}
			>
				★★★★★
			</span>
		</span>
	)
}

export default Stars
