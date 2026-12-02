import { FC } from 'react'

type PropsType = {
	rating: number
}

const STARS = '★★★★★'

const Stars: FC<PropsType> = ({ rating }) => (
	<span
		role='img'
		aria-label={`Rated ${rating.toFixed(1)} out of 10`}
		className='relative inline-block whitespace-nowrap text-base leading-none tracking-[2px] text-white/25'
	>
		{STARS}
		<span
			className='absolute inset-y-0 left-0 overflow-hidden text-white'
			style={{ width: `${rating * 10}%` }}
		>
			{STARS}
		</span>
	</span>
)

export default Stars
