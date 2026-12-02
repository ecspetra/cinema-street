import classNames from 'classnames'

export const POPUP_CLASS_NAME =
	'absolute z-30 flex flex-col gap-0.5 p-1.5 bg-gray-900 border border-white/15 rounded-lg shadow-popup overflow-y-auto overscroll-contain'

export const POPUP_MESSAGE_CLASS_NAME =
	'flex-none px-3 py-3.5 text-sm text-center text-gray-400'

export const getPopupOptionClassName = ({
	isActive = false,
	isSelected = false,
	className,
}: {
	isActive?: boolean
	isSelected?: boolean
	className?: string
} = {}) =>
	classNames(
		'flex flex-none items-center gap-2.5 w-full min-h-[44px] px-3 py-2 rounded text-sm leading-snug text-left cursor-pointer transition-colors duration-200 hover:bg-white/10',
		isActive && 'bg-white/10',
		isSelected ? 'text-coral' : 'text-white',
		className
	)
