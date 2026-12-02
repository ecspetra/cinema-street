import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
	ReactNode,
} from 'react'
import { auth } from '@/firebase/config'
import { onAuthStateChanged, User } from 'firebase/auth'
import { removeCookie, setCookie } from '@/handlers/handleCookies'
import { userProfileInfoListener } from '@/firebase/handlers/profileHandlers/userProfileInfoListener'

export interface AuthContextType {
	// False until Firebase has restored the session, including on the server
	isAuthReady: boolean
	isLoggedIn: boolean
	userId: string
	photoURL: string
	userName: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
	const context = useContext(AuthContext)
	if (context === undefined) {
		throw new Error('useAuth must be used within an AuthProvider')
	}
	return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
	const [currentUser, setCurrentUser] = useState<User | null>(null)
	const [isAuthReady, setIsAuthReady] = useState<boolean>(false)
	const [photoURL, setPhotoURL] = useState<string>('')
	const [userName, setUserName] = useState<string>('')
	const userId = currentUser?.uid ?? ''

	const syncProfile = useCallback((user: User | null) => {
		setPhotoURL(user?.photoURL ?? '')
		setUserName(user?.displayName ?? '')
	}, [])

	useEffect(
		() =>
			onAuthStateChanged(auth, user => {
				setCurrentUser(user)
				syncProfile(user)
				setIsAuthReady(true)

				// The server reads the cookie to render collection pages
				if (user) {
					setCookie('uid', user.uid, { path: '/' })
				} else {
					removeCookie('uid', { path: '/' })
				}
			}),
		[syncProfile]
	)

	// The database holds the latest name and photo, which the profile page
	// can change at any time
	useEffect(() => {
		if (!currentUser) return

		return userProfileInfoListener(currentUser.uid, info => {
			setPhotoURL(info.photoURL ?? currentUser.photoURL ?? '')
			setUserName(info.displayName ?? currentUser.displayName ?? '')
		})
	}, [currentUser])

	const value = useMemo<AuthContextType>(
		() => ({ isAuthReady, isLoggedIn: !!userId, userId, photoURL, userName }),
		[isAuthReady, userId, photoURL, userName]
	)

	return (
		<AuthContext.Provider value={value}>
			{children}
		</AuthContext.Provider>
	)
}
