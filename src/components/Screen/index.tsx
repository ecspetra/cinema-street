import { FC, ReactNode } from 'react'
import ScreenTabs, { IScreenTab } from '@/components/Screen/ScreenTabs'

type PropsType = {
	backdropSrc: string
	title: ReactNode
	facts?: ReactNode
	actions?: ReactNode
	tabs: IScreenTab[]
	// Cover shown to the left of the information
	posterSrc?: string
	posterAlt?: string
}

// Full-bleed film screen: dusk-washed backdrop, title, actions and tabbed info
const Screen: FC<PropsType> = ({
	backdropSrc,
	title,
	facts,
	actions,
	tabs,
	posterSrc,
	posterAlt = '',
}) => {
	return (
		<section className='relative isolate overflow-hidden bg-dusk -mt-[var(--header-height)] mx-[calc(var(--gutter)*-1)] px-[var(--gutter)] md:min-h-[min(88vh,1000px)] flex flex-col justify-end mb-2'>
			{backdropSrc && (
				<img
					key={backdropSrc}
					src={backdropSrc}
					alt=''
					className='absolute inset-0 w-full h-full object-cover object-[center_18%] -z-10'
				/>
			)}
			<div className='absolute inset-0 -z-10 screen-wash' />
			<div className='flex flex-col md:flex-row md:items-start gap-6 md:gap-10 pt-[150px] md:pt-[clamp(170px,26vh,340px)]'>
				{posterSrc && (
					<img
						src={posterSrc}
						alt={posterAlt}
						className='w-32 md:w-[220px] lg:w-[250px] flex-none aspect-[2/3] object-cover rounded-lg bg-gray-800 shadow-[0_24px_48px_rgb(0_0_0/0.55)]'
					/>
				)}
				<div className='flex-1 min-w-0'>
					<div className='flex flex-wrap justify-between items-end gap-5'>
						<div className='min-w-0'>
							<h1 className='break-words text-[clamp(1.875rem,3.4vw,3.5rem)] font-light leading-tight max-w-[20ch]'>
								{title}
							</h1>
							{facts && <div className='mt-3'>{facts}</div>}
						</div>
						{actions && (
							<div className='flex flex-wrap gap-2 w-full lg:w-auto'>
								{actions}
							</div>
						)}
					</div>
					<ScreenTabs tabs={tabs} />
				</div>
			</div>
		</section>
	)
}

export default Screen
