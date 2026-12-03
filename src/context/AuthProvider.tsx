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
import { removeEmailFromStorage } from '@/firebase/handlers/profileHandlers/removeEmailFromStorage'

export interface AuthContextType {
	isAuthReady: boolean
	isLoggedIn: boolean
	userId: string
	photoURL: string
	userName: string
	email: string
	refreshAuthUser: () => void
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
	const [email, setEmail] = useState<string>('')
	const userId = currentUser?.uid ?? ''

	const syncProfile = useCallback((user: User | null) => {
		setPhotoURL(user?.photoURL ?? '')
		setUserName(user?.displayName ?? '')
		setEmail(user?.email ?? '')
	}, [])

	const refreshAuthUser = useCallback(
		() => setEmail(auth.currentUser?.email ?? ''),
		[]
	)

	useEffect(
		() =>
			onAuthStateChanged(auth, user => {
				setCurrentUser(user)
				syncProfile(user)
				setIsAuthReady(true)

				if (user) {
					setCookie('uid', user.uid, { path: '/' })
					removeEmailFromStorage(user.uid).catch(() => {})
				} else {
					removeCookie('uid', { path: '/' })
				}
			}),
		[syncProfile]
	)

	useEffect(() => {
		if (!currentUser) return

		return userProfileInfoListener(currentUser.uid, info => {
			setPhotoURL(info.photoURL ?? currentUser.photoURL ?? '')
			setUserName(info.displayName ?? currentUser.displayName ?? '')
		})
	}, [currentUser])

	const value = useMemo<AuthContextType>(
		() => ({
			isAuthReady,
			isLoggedIn: !!userId,
			userId,
			photoURL,
			userName,
			email,
			refreshAuthUser,
		}),
		[isAuthReady, userId, photoURL, userName, email, refreshAuthUser]
	)

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
