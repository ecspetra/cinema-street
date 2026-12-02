import { FC, ReactNode, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

type PropsType = {
	children: ReactNode
	isScrollLocked?: boolean
}

const SCROLL_LOCK_CLASS_NAME = 'overflow-hidden'

const Portal: FC<PropsType> = ({ children, isScrollLocked = false }) => {
	const [isMounted, setIsMounted] = useState<boolean>(false)

	useEffect(() => setIsMounted(true), [])

	useEffect(() => {
		if (!isScrollLocked) return

		document.body.classList.add(SCROLL_LOCK_CLASS_NAME)
		return () => document.body.classList.remove(SCROLL_LOCK_CLASS_NAME)
	}, [isScrollLocked])

	return isMounted ? createPortal(children, document.body) : null
}

export default Portal
