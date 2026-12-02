import { FC } from 'react'
import Link from 'next/link'
import classNames from 'classnames'

type PropsType = {
	className?: string
}

const Logo: FC<PropsType> = ({ className }) => (
	<Link
		href='/'
		aria-label='CinemaStreet, home'
		className={classNames(
			'flex justify-center items-center min-h-[34px] font-logo font-black text-sm sm:text-base text-white whitespace-nowrap',
			className
		)}
	>
		<span className='text-logo pl-2 py-1 border-y-2 border-l-2 border-logo'>
			CINEMA&nbsp;
		</span>
		<span className='pr-2 py-1'>Street</span>
	</Link>
)

export default Logo
