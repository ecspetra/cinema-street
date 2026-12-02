import { FC, ReactNode, useRef } from 'react'
import classNames from 'classnames'
import { CSSTransition } from 'react-transition-group'
import { faEllipsisVertical, faGear } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Button from '@/app/components/UI/Button'
import { DropdownContext } from '@/app/components/UI/Dropdown/DropdownContext'
import { POPUP_CLASS_NAME } from '@/app/components/UI/Popup/popupClassNames'
import { useClickOutsideContainer } from '@/hooks/useClickOutsideContainer'
import { DROPDOWN_TRANSITION, POPUP_MS } from '@/constants/transitions'

type PropsType = {
	children: ReactNode
	icon?: 'settings' | 'dots'
	label?: string
	className?: string
}

const Dropdown: FC<PropsType> = ({
	children,
	icon = 'dots',
	label = 'More actions',
	className,
}) => {
	const containerRef = useRef<HTMLSpanElement | null>(null)
	const menuRef = useRef<HTMLSpanElement | null>(null)
	const { isOpen, onToggleContainer, onCloseContainer } =
		useClickOutsideContainer(containerRef)

	return (
		<span
			ref={containerRef}
			className={classNames(
				'absolute top-2 right-2 md:top-4 md:right-4 z-20',
				className
			)}
		>
			<Button
				context='icon'
				onClick={onToggleContainer}
				ariaLabel={label}
				ariaExpanded={isOpen}
			>
				<FontAwesomeIcon
					icon={icon === 'settings' ? faGear : faEllipsisVertical}
					className='w-5 h-5'
				/>
			</Button>
			<CSSTransition
				in={isOpen}
				timeout={POPUP_MS}
				classNames={DROPDOWN_TRANSITION}
				nodeRef={menuRef}
				unmountOnExit
			>
				<span
					ref={menuRef}
					role='menu'
					className={classNames(
						POPUP_CLASS_NAME,
						'right-0 top-full mt-2 w-56'
					)}
				>
					<DropdownContext.Provider value={onCloseContainer}>
						{children}
					</DropdownContext.Provider>
				</span>
			</CSSTransition>
		</span>
	)
}

export default Dropdown
