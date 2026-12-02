import { FC, ReactNode } from 'react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'

type PropsType = {
	children: ReactNode
}

const MainLayout: FC<PropsType> = ({ children }) => (
	<>
		<Header />
		<main className='w-full pt-[var(--header-height)] px-[var(--gutter)] pb-16 relative min-h-screen flex flex-col text-base'>
			{children}
		</main>
		<Footer />
	</>
)

export default MainLayout
