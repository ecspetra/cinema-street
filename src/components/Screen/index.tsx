import { FC, ReactNode } from 'react'
import Image from 'next/image'
import Backdrop from '@/components/Backdrop'
import ScreenTabs, { IScreenTab } from '@/components/Screen/ScreenTabs'

type PropsType = {
	backdropSrc: string
	title: ReactNode
	facts?: ReactNode
	actions?: ReactNode
	tabs: IScreenTab[]
	posterSrc?: string
	posterAlt?: string
}

const Screen: FC<PropsType> = ({
	backdropSrc,
	title,
	facts,
	actions,
	tabs,
	posterSrc,
	posterAlt = '',
}) => (
	<section className='relative isolate bg-dusk -mt-header -mx-gutter px-gutter md:min-h-[min(88vh,1000px)] flex flex-col justify-end mb-2'>
		<Backdrop src={backdropSrc} imageClassName='object-[center_18%]' />
		<div className='flex flex-col md:flex-row md:items-start gap-6 md:gap-10 pt-[calc(var(--header-height)+60px)] md:pt-[clamp(170px,26vh,340px)]'>
			{posterSrc && (
				<Image
					src={posterSrc}
					alt={posterAlt}
					width={250}
					height={375}
					priority
					sizes='(min-width: 1024px) 250px, (min-width: 768px) 220px, 128px'
					className='w-32 md:w-[220px] lg:w-[250px] flex-none aspect-[2/3] object-cover rounded-lg bg-gray-800 shadow-poster'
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
						<div className='flex flex-wrap gap-2 w-full lg:w-auto [&>*]:flex-1 sm:[&>*]:flex-none'>
							{actions}
						</div>
					)}
				</div>
				<ScreenTabs tabs={tabs} />
			</div>
		</div>
	</section>
)

export default Screen
