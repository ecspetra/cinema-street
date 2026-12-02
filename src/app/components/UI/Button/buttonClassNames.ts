import classNames from 'classnames'

const BLOCK =
	'w-full md:w-60 text-sm min-h-[44px] rounded px-4 py-2.5 flex justify-center items-center'

const OUTLINE =
	'border border-white/40 text-white hover:border-white hover:bg-white/10'

const BUTTON_CLASS_NAMES = {
	filled: `${BLOCK} bg-coral border border-coral text-coral-ink hover:bg-coral-light hover:border-coral-light`,
	filledDark: `${BLOCK} bg-gray-800 border border-gray-800 hover:bg-gray-700`,
	empty: `${BLOCK} ${OUTLINE}`,
	collection: `${BLOCK} border border-white bg-white text-coral-ink hover:bg-white/85`,
	pill: `rounded-3xl px-5 py-2 text-sm ${OUTLINE}`,
	image: 'flex justify-center items-center',
	text: 'text-sm inline-flex items-center h-fit min-h-[36px] text-coral hover:text-coral-light',
	'icon-text':
		'text-sm rounded p-2 min-h-[36px] bg-white/10 leading-tight hover:bg-white/20 hover:text-coral-light flex justify-start items-center',
	icon: 'w-10 h-10 md:w-11 md:h-11 flex justify-center items-center bg-black/60 border border-white/30 hover:border-white rounded-full z-10',
}

export type ButtonContext = keyof typeof BUTTON_CLASS_NAMES

export const getButtonClassName = (
	context: ButtonContext,
	className?: string
) =>
	classNames(
		'duration-300 relative leading-none font-medium disabled:opacity-60 disabled:cursor-not-allowed',
		BUTTON_CLASS_NAMES[context],
		className
	)
