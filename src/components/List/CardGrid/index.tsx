import { forwardRef, ReactNode } from 'react'
import classNames from 'classnames'

type PropsType = {
	children: ReactNode
	className?: string
}

const CardGrid = forwardRef<HTMLDivElement, PropsType>(
	({ children, className }, ref) => (
		<div
			ref={ref}
			className={classNames(
				'grid grid-cols-2 gap-x-2.5 min-[481px]:grid-cols-cards min-[481px]:gap-x-3.5',
				className
			)}
		>
			{children}
		</div>
	)
)

CardGrid.displayName = 'CardGrid'

export default CardGrid
