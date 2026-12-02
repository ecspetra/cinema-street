import { CSSTransitionClassNames } from 'react-transition-group/CSSTransition'

export const FADE_MS = 500
export const POPUP_MS = 300

export const FADE_TRANSITION: CSSTransitionClassNames = {
	enter: 'opacity-0',
	enterActive: 'opacity-100 transition-opacity duration-500 ease-in',
	exit: 'opacity-100',
	exitActive: 'opacity-0 translate-x-40 transition-all duration-500 ease-in',
}

export const DROPDOWN_TRANSITION: CSSTransitionClassNames = {
	enter: 'opacity-0 -translate-y-3',
	enterActive:
		'opacity-100 translate-y-0 transition-all duration-300 ease-in',
	exit: 'opacity-100 translate-y-0',
	exitActive: 'opacity-0 -translate-y-3 transition-all duration-300 ease-in',
}

export const MODAL_TRANSITION: CSSTransitionClassNames = {
	appear: 'opacity-0 translate-y-3',
	appearActive:
		'opacity-100 translate-y-0 transition-all duration-300 ease-in',
	exit: 'opacity-100 translate-y-0',
	exitActive: 'opacity-0 translate-y-3 transition-all duration-300 ease-in',
	exitDone: 'opacity-0 translate-y-3',
}

export const CARD_EXIT_TRANSITION: CSSTransitionClassNames = {
	exit: 'opacity-100 translate-y-0',
	exitActive: 'opacity-0 -translate-y-32 transition-all duration-500 ease-in',
}
