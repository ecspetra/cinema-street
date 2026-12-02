import { FC } from 'react'
import Image from 'next/image'
import classNames from 'classnames'

type PropsType = {
	src?: string
	imageClassName?: string
}

const Backdrop: FC<PropsType> = ({ src, imageClassName }) => (
	<div className='absolute inset-0 -z-10 overflow-hidden'>
		{src && (
			<Image
				key={src}
				src={src}
				alt=''
				fill
				priority
				sizes='100vw'
				className={classNames('object-cover', imageClassName)}
			/>
		)}
		<div className='absolute inset-0 bg-wash' />
	</div>
)

export default Backdrop
