import { FC, ReactNode } from 'react'
import classNames from 'classnames'
import Backdrop from '@/components/Backdrop'
import { getTmdbImageUrl } from '@/constants/images'

type PropsType = {
	imagePath?: string
	title?: ReactNode
	text?: ReactNode
	children?: ReactNode
	className?: string
}

const PageHero: FC<PropsType> = ({
	imagePath,
	title,
	text,
	children,
	className,
}) => (
	<section
		className={classNames(
			'relative isolate z-30 bg-dusk -mt-header -mx-gutter px-gutter pt-[calc(var(--header-height)+80px)] md:pt-[calc(var(--header-height)+clamp(110px,20vh,240px))] pb-8 mb-6',
			className
		)}
	>
		<Backdrop
			src={getTmdbImageUrl(imagePath, 'backdrop')}
			imageClassName='object-[center_25%]'
		/>
		{title && (
			<h1 className='break-words text-[clamp(2rem,5vw,4.5rem)] font-light leading-tight max-w-[22ch]'>
				{title}
			</h1>
		)}
		{text && <p className='mt-3 max-w-[60ch] text-white/85'>{text}</p>}
		{children && (
			<div className={classNames(!!title && 'mt-7')}>{children}</div>
		)}
	</section>
)

export default PageHero
