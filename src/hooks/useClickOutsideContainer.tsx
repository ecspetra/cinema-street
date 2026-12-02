import { useCallback, useEffect, useState, RefObject } from 'react'

// Open state for a popup that closes on a click outside it or on Escape
export const useClickOutsideContainer = (ref: RefObject<HTMLElement>) => {
	const [isOpen, setIsOpen] = useState<boolean>(false)

	const onOpenContainer = useCallback(() => setIsOpen(true), [])
	const onCloseContainer = useCallback(() => setIsOpen(false), [])
	const onToggleContainer = useCallback(
		() => setIsOpen(prevState => !prevState),
		[]
	)

	useEffect(() => {
		if (!isOpen) return

		const handleClickOutside = (event: MouseEvent) => {
			if (ref.current && !ref.current.contains(event.target as Node)) {
				setIsOpen(false)
			}
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setIsOpen(false)
		}

		document.addEventListener('click', handleClickOutside)
		document.addEventListener('keydown', handleKeyDown)

		return () => {
			document.removeEventListener('click', handleClickOutside)
			document.removeEventListener('keydown', handleKeyDown)
		}
	}, [isOpen, ref])

	return { isOpen, onOpenContainer, onCloseContainer, onToggleContainer }
}
