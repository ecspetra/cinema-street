import { FC, KeyboardEvent, ReactNode, useId, useState } from 'react'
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
	const baseId = useId()
	const [selectedId, setSelectedId] = useState<string>(tabs[0]?.id ?? '')
	const getTabId = (id: string) => `${baseId}-tab-${id}`
	const getPanelId = (id: string) => `${baseId}-panel-${id}`

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return

		const step = event.key === 'ArrowRight' ? 1 : -1
		const currentIdx = tabs.findIndex(tab => tab.id === selectedId)
		const nextTab = tabs[(currentIdx + step + tabs.length) % tabs.length]

		event.preventDefault()
		setSelectedId(nextTab.id)
		document.getElementById(getTabId(nextTab.id))?.focus()
	}

	return (
		<>
			<div
				role='tablist'
				onKeyDown={handleKeyDown}
				className='mt-7 flex gap-1 border-b border-white/15 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
			>
				{tabs.map(tab => {
					const isSelected = tab.id === selectedId

					return (
						<button
							key={tab.id}
							id={getTabId(tab.id)}
							type='button'
							role='tab'
							aria-selected={isSelected}
							aria-controls={getPanelId(tab.id)}
							tabIndex={isSelected ? 0 : -1}
							onClick={() => setSelectedId(tab.id)}
							className={classNames(
								'flex-none text-sm font-medium px-4 sm:px-5 py-3 border-b-2 duration-300',
								isSelected
									? 'border-coral text-white'
									: 'border-transparent text-white/75 hover:text-white'
							)}
						>
							{tab.label}
						</button>
					)
				})}
			</div>
			{tabs.map(tab => (
				<div
					key={tab.id}
					id={getPanelId(tab.id)}
					role='tabpanel'
					aria-labelledby={getTabId(tab.id)}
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
