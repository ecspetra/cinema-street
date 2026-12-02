import { FC, ReactNode, useState } from 'react'
import classNames from 'classnames'

export interface IScreenTab {
	id: string
	label: string
	content: ReactNode
}

type PropsType = {
	tabs: IScreenTab[]
}

const ScreenTabs: FC<PropsType> = ({ tabs }) => {
	const [selectedId, setSelectedId] = useState<string>(tabs[0]?.id ?? '')

	return (
		<>
			<div
				role='tablist'
				className='mt-7 flex gap-1 border-b border-white/15 overflow-x-auto scrollbar-hide'
			>
				{tabs.map(tab => (
					<button
						key={tab.id}
						type='button'
						role='tab'
						aria-selected={tab.id === selectedId}
						onClick={() => setSelectedId(tab.id)}
						className={classNames(
							'flex-none text-sm font-medium px-5 py-3 border-b-2 duration-300',
							tab.id === selectedId
								? 'border-coral text-white'
								: 'border-transparent text-white/75 hover:text-white'
						)}
					>
						{tab.label}
					</button>
				))}
			</div>
			{/* Panels stay mounted so ratings are not refetched on every switch */}
			{tabs.map(tab => (
				<div
					key={tab.id}
					role='tabpanel'
					hidden={tab.id !== selectedId}
					className='py-5 md:min-h-[170px]'
				>
					{tab.content}
				</div>
			))}
		</>
	)
}

export default ScreenTabs
