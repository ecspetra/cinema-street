import { FC, useState } from 'react'
import classNames from 'classnames'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Title from '@/app/components/UI/Title/Title'
import Button from '@/app/components/UI/Button'
import Loader from '@/components/Loader'
import useMark from '@/components/Mark/hooks/useMark'
import { UserCollections } from '@/constants/enum'

const MAX_MARK = 10
const MARKS = Array.from({ length: MAX_MARK }, (_, idx) => idx + 1)

type PropsType = {
	markedItemId: number
	collectionType: UserCollections.movie | UserCollections.tv
}

// Ten stars to rate a movie or TV show
const Mark: FC<PropsType> = ({ markedItemId, collectionType }) => {
	const {
		markValue,
		isLoadingMark,
		isLoggedIn,
		isAuthReady,
		saveMark,
		removeMark,
	} =
		useMark(markedItemId, collectionType)
	// The star under the pointer previews the mark
	const [hoveredValue, setHoveredValue] = useState<number>(0)
	const shownValue = hoveredValue || markValue

	return (
		<div className='mb-4 relative'>
			<Title variant='h3'>My mark</Title>
			<div className='flex flex-wrap items-center gap-x-3 gap-y-2'>
				<div
					role='radiogroup'
					aria-label='Rate from 1 to 10'
					aria-busy={isLoadingMark}
					className={classNames(
						'flex items-center -mx-1 duration-300',
						isLoadingMark && 'opacity-50 pointer-events-none'
					)}
					onMouseLeave={() => setHoveredValue(0)}
				>
					{MARKS.map(value => (
						<button
							key={value}
							type='button'
							role='radio'
							aria-checked={value === markValue}
							aria-label={`${value} of ${MAX_MARK}`}
							disabled={isLoadingMark}
							onClick={() => saveMark(value)}
							onMouseEnter={() => setHoveredValue(value)}
							onFocus={() => setHoveredValue(value)}
							onBlur={() => setHoveredValue(0)}
							// Narrow on phones so ten stars fit in one row
							className={classNames(
								'w-7 h-10 sm:w-8 flex justify-center items-center duration-300',
								value <= shownValue ? 'text-rose-500' : 'text-rose-900'
							)}
						>
							<FontAwesomeIcon icon={faStar} />
						</button>
					))}
				</div>
				{/* Always takes its place, so the row does not grow or wrap when
				    a mark is set or removed */}
				<span
					className={classNames(
						'flex items-center gap-3 min-h-[40px]',
						!markValue && 'invisible'
					)}
				>
					{isLoadingMark ? (
						<Loader type='static' className='!w-auto' />
					) : (
						<span className='text-sm font-semibold w-5'>{markValue}</span>
					)}
					<Button
						onClick={removeMark}
						context='text'
						disabled={isLoadingMark || !markValue}
					>
						Remove my mark
					</Button>
				</span>
			</div>
			{isAuthReady && !isLoggedIn && (
				<p className='text-gray-400 text-sm mt-2'>
					Please login or register to be able to rate the movie
				</p>
			)}
		</div>
	)
}

export default Mark
