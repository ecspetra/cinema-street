import { FC, ReactNode, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

type PropsType = {
	children: ReactNode
	// Locks page scrolling while the portal is open
	isScrollLocked?: boolean
}

const Portal: FC<PropsType> = ({ children, isScrollLocked = false }) => {
	const [isMounted, setIsMounted] = useState<boolean>(false)

	useEffect(() => setIsMounted(true), [])

	useEffect(() => {
		if (!isScrollLocked) return

		document.body.classList.add('modal-open')
		return () => document.body.classList.remove('modal-open')
	}, [isScrollLocked])

	// document is not available while rendering on the server
	return isMounted ? createPortal(children, document.body) : null
}

export default Portal
