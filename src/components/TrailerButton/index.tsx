import { FC, useRef, useState } from 'react'
import ReactPlayer from 'react-player'
import { faPlay } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Button from '@/app/components/UI/Button'

type PropsType = {
	videoKey: string
}

const TrailerButton: FC<PropsType> = ({ videoKey }) => {
	const dialogRef = useRef<HTMLDialogElement | null>(null)
	const [isOpen, setIsOpen] = useState<boolean>(false)

	const openTrailer = () => {
		setIsOpen(true)
		dialogRef.current?.showModal()
	}

	return (
		<>
			<Button className='!w-auto' onClick={openTrailer}>
				<FontAwesomeIcon icon={faPlay} className='mr-2' />
				Watch trailer
			</Button>
			<dialog
				ref={dialogRef}
				className='m-auto w-[min(960px,94vw)] p-0 overflow-hidden bg-black text-white border-0 rounded-lg backdrop:bg-[rgb(10_8_22/0.9)]'
				aria-label='Trailer'
				onClose={() => setIsOpen(false)}
			>
				<button
					type='button'
					className='block ml-auto px-4 py-3 text-sm font-medium'
					onClick={() => dialogRef.current?.close()}
				>
					Close
				</button>
				{isOpen && (
					<ReactPlayer
						url={`https://www.youtube.com/watch?v=${videoKey}`}
						controls={true}
						playing={true}
						width={'100%'}
						height={'auto'}
						style={{ aspectRatio: '16/9' }}
					/>
				)}
			</dialog>
		</>
	)
}

export default TrailerButton
