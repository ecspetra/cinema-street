import { FC } from 'react'
import classNames from 'classnames'

type PropsType = {
	src?: string
	imageClassName?: string
}

const Backdrop: FC<PropsType> = ({ src, imageClassName }) => (
	<div className='absolute inset-0 -z-10 overflow-hidden'>
		{src && (
			<img
				key={src}
				src={src}
				alt=''
				className={classNames(
					'w-full h-full object-cover',
					imageClassName
				)}
			/>
		)}
		<div className='absolute inset-0 bg-wash' />
	</div>
)

export default Backdrop
