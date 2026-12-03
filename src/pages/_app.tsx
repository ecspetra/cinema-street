import '@fortawesome/fontawesome-svg-core/styles.css'
import '@/app/globals.css'
import { config } from '@fortawesome/fontawesome-svg-core'
import { AppProps } from 'next/app'
import Head from 'next/head'
import { AuthProvider } from '@/context/AuthProvider'
import { ModalProvider } from '@/context/ModalProvider'
import MainLayout from '@/components/MainLayout'
import Modal from '@/app/components/UI/Modal'
import PageLoader from '@/app/components/PageLoader'

config.autoAddCss = false

const App = ({ Component, pageProps }: AppProps) => (
	<>
		<Head>
			<title>CinemaStreet</title>
			<meta
				name='viewport'
				content='width=device-width, initial-scale=1, viewport-fit=cover'
			/>
		</Head>
		<PageLoader>
			<AuthProvider>
				<ModalProvider>
					<MainLayout>
						<Component {...pageProps} />
					</MainLayout>
					<Modal />
				</ModalProvider>
			</AuthProvider>
		</PageLoader>
	</>
)

export default App
