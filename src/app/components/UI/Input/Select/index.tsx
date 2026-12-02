import { FC, KeyboardEvent, useEffect, useRef, useState } from 'react'
import classNames from 'classnames'
import { faCheck, faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useClickOutsideContainer } from '@/hooks/useClickOutsideContainer'

export interface ISelectOption {
	value: string
	label: string
}

type PropsType = {
	id: string
	label: string
	options: ISelectOption[]
	value: string
	onChange: (value: string) => void
	placeholder?: string
	className?: string
}

// Select with a list styled like the other popups. Follows the ARIA listbox
// pattern: focus stays on the button and the arrow keys move through options.
const Select: FC<PropsType> = ({
	id,
	label,
	options,
	value,
	onChange,
	placeholder = 'Select',
	className,
}) => {
	const containerRef = useRef<HTMLDivElement | null>(null)
	const { isOpen, onOpenContainer, onCloseContainer, onToggleContainer } =
		useClickOutsideContainer(containerRef)
	const selectedIdx = options.findIndex(option => option.value === value)
	const [activeIdx, setActiveIdx] = useState<number>(selectedIdx)
	const listId = `${id}-list`
	const getOptionId = (idx: number) => `${id}-option-${idx}`

	// Opening starts from the selected option
	useEffect(() => {
		if (isOpen) setActiveIdx(Math.max(selectedIdx, 0))
	}, [isOpen, selectedIdx])

	useEffect(() => {
		if (!isOpen || activeIdx < 0) return

		// Keeps the option chosen with the keyboard in view
		document
			.getElementById(`${id}-option-${activeIdx}`)
			?.scrollIntoView({ block: 'nearest' })
	}, [isOpen, activeIdx, id])

	const selectOption = (idx: number) => {
		const option = options[idx]
		if (option) onChange(option.value)
		onCloseContainer()
	}

	const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		const lastIdx = options.length - 1

		switch (event.key) {
			case 'ArrowDown':
			case 'ArrowUp': {
				event.preventDefault()
				if (!isOpen) {
					onOpenContainer()
					return
				}
				const step = event.key === 'ArrowDown' ? 1 : -1
				setActiveIdx(idx => Math.min(Math.max(idx + step, 0), lastIdx))
				return
			}
			case 'Home':
			case 'End':
				if (!isOpen) return
				event.preventDefault()
				setActiveIdx(event.key === 'Home' ? 0 : lastIdx)
				return
			case 'Enter':
			case ' ':
				event.preventDefault()
				if (isOpen) {
					selectOption(activeIdx)
				} else {
					onOpenContainer()
				}
				return
			case 'Tab':
				onCloseContainer()
		}
	}

	return (
		<div ref={containerRef} className={classNames('relative w-full', className)}>
			<span
				id={`${id}-label`}
				className='text-xs text-gray-500 font-semibold absolute top-2 left-3 pointer-events-none z-10'
			>
				{label}
			</span>
			<button
				id={id}
				type='button'
				role='combobox'
				aria-haspopup='listbox'
				aria-expanded={isOpen}
				aria-controls={listId}
				aria-labelledby={`${id}-label ${id}`}
				aria-activedescendant={
					isOpen && activeIdx >= 0 ? getOptionId(activeIdx) : undefined
				}
				onClick={onToggleContainer}
				onKeyDown={handleKeyDown}
				className={classNames(
					'w-full h-16 flex items-end justify-between gap-2 pt-6 pb-3 pl-3 pr-3 rounded border text-sm text-left duration-300',
					isOpen
						? 'border-white'
						: 'border-white/20 hover:border-white focus-visible:border-white'
				)}
			>
				<span className={classNames('truncate', !value && 'text-gray-400')}>
					{options[selectedIdx]?.label ?? placeholder}
				</span>
				<FontAwesomeIcon
					icon={faChevronDown}
					className={classNames(
						'w-3 h-3 flex-none mb-1 duration-300',
						isOpen && 'rotate-180'
					)}
				/>
			</button>
			{isOpen && (
				<ul
					id={listId}
					role='listbox'
					aria-labelledby={`${id}-label`}
					className='popup top-full left-0 mt-1 w-full max-h-[min(18rem,60vh)]'
				>
					{!options.length && <li className='popup__message'>{placeholder}</li>}
					{options.map((option, idx) => {
						const isSelected = option.value === value

						return (
							<li
								key={option.value}
								id={getOptionId(idx)}
								role='option'
								aria-selected={isSelected}
								onClick={() => selectOption(idx)}
								onMouseEnter={() => setActiveIdx(idx)}
								className={classNames(
									'popup__option',
									idx === activeIdx && 'popup__option--active',
									isSelected && 'popup__option--selected'
								)}
							>
								<span className='flex-1 min-w-0 truncate'>{option.label}</span>
								{isSelected && (
									<FontAwesomeIcon icon={faCheck} className='w-3 h-3 flex-none' />
								)}
							</li>
						)
					})}
				</ul>
			)}
		</div>
	)
}

export default Select
