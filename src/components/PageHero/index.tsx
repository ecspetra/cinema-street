import { FC, ReactNode } from 'react'
import classNames from 'classnames'
import { ORIGINAL_IMAGE_SRC } from '@/constants/images'

type PropsType = {
	// TMDB image path, shown across the full width of the screen
	imagePath?: string
	title?: ReactNode
	text?: ReactNode
	children?: ReactNode
	className?: string
}

// Page header in the style of the home screen: dusk-washed still behind a
// light title, with room for a search box or other content
const PageHero: FC<PropsType> = ({
	imagePath,
	title,
	text,
	children,
	className,
}) => {
	return (
		<section
			className={classNames(
				'relative isolate z-10 bg-dusk -mt-[var(--header-height)] mx-[calc(var(--gutter)*-1)] px-[var(--gutter)] pt-[calc(var(--header-height)+110px)] md:pt-[calc(var(--header-height)+clamp(110px,20vh,240px))] pb-8 mb-6',
				className
			)}
		>
			{/* The image is clipped here, not on the section, so search
			    suggestions can open below the hero */}
			<div className='absolute inset-0 -z-10 overflow-hidden'>
				{imagePath && (
					<img
						src={ORIGINAL_IMAGE_SRC.replace(
							'{imageSrc}',
							imagePath
						)}
						alt=''
						className='w-full h-full object-cover object-[center_25%]'
					/>
				)}
				<div className='absolute inset-0 screen-wash' />
			</div>
			{title && (
				<h1 className='break-words text-[clamp(2.25rem,5vw,4.5rem)] font-light leading-tight max-w-[22ch]'>
					{title}
				</h1>
			)}
			{text && <p className='mt-3 max-w-[60ch] text-white/85'>{text}</p>}
			{children && <div className={title ? 'mt-7' : ''}>{children}</div>}
		</section>
	)
}

export default PageHero
