import { FC } from 'react'
import Stars from '@/components/Stars'

type PropsType = {
	rating?: number
	voteCount?: number
	items: (string | undefined | null | false)[]
}

const ScreenFacts: FC<PropsType> = ({ rating, voteCount = 0, items }) => {
	return (
		<div className='flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium'>
			{rating === undefined ? null : voteCount > 0 ? (
				<>
					<Stars rating={rating} />
					<span className='border border-white/50 rounded px-2 text-xs font-semibold'>
						TMDB {rating.toFixed(1)}
					</span>
					<span className='text-white/75'>{voteCount} voted</span>
				</>
			) : (
				<span className='text-white/75'>Not rated yet</span>
			)}
			{items.filter(Boolean).map(item => (
				<span key={item as string}>{item}</span>
			))}
		</div>
	)
}

export default ScreenFacts
