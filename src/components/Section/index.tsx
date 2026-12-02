import { forwardRef, ReactNode } from 'react'
import classNames from 'classnames'
import Title from '@/app/components/UI/Title/Title'

type PropsType = {
	children: ReactNode
	title?: ReactNode
	titleVariant?: 'h1' | 'h2' | 'h3'
	aside?: ReactNode
	className?: string
}

const Section = forwardRef<HTMLElement, PropsType>(
	({ children, title, titleVariant = 'h1', aside, className }, ref) => (
		<section
			ref={ref}
			className={classNames(
				'border-t border-white/15 pt-10 mb-12',
				className
			)}
		>
			{aside ? (
				<div className='flex flex-wrap justify-between items-center gap-4 mb-5'>
					{title && (
						<Title variant={titleVariant} className='!mb-0'>
							{title}
						</Title>
					)}
					{aside}
				</div>
			) : (
				title && <Title variant={titleVariant}>{title}</Title>
			)}
			{children}
		</section>
	)
)

Section.displayName = 'Section'

export default Section
