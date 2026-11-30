import {
	createContext,
	useContext,
	useEffect,
	useState,
	ReactNode,
} from 'react'
import { auth, AuthContextType } from '@/firebase/config'
import { onAuthStateChanged, reload, User } from 'firebase/auth'
import { removeCookie, setCookie } from '@/handlers/handleCookies'
import { userContextListener } from '@/firebase/handlers/authHandlers/userContextListener'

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
	const [isLoading, setIsLoading] = useState<boolean>(true)

	// Bumped after reload() so consumers re-render with the refreshed profile.
	// reload() mutates the same User object, so setCurrentUser alone would not
	// trigger a render, and toggling isLoading would unmount the whole app.
	const [, setProfileVersion] = useState<number>(0)
	const currentPhotoURL = currentUser?.photoURL ?? ''
	const currentUserName = currentUser?.displayName ?? ''

	const updateUserProfile = async () => {
		if (!currentUser) return

		try {
			await reload(currentUser)
			setCurrentUser(auth.currentUser)
			setProfileVersion(version => version + 1)
		} catch (error) {
			console.error('Failed to reload user profile', error)
		}
	}

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, user => {
			setCurrentUser(user)
			setIsLoading(false)

			if (user) {
				setCookie('uid', user.uid, { path: '/' })
			} else {
				removeCookie('uid', { path: '/' })
			}
		})

		return unsubscribe
	}, [])

	useEffect(() => {
		if (!currentUser) return

		const oldUserProfileData = {
			userId: currentUser.uid,
			photoURL: currentPhotoURL,
			userName: currentUserName,
		}

		return userContextListener(oldUserProfileData, updateUserProfile)
	}, [currentUser, currentPhotoURL, currentUserName])

	const value: AuthContextType = {
		isLoggedIn: currentUser !== null,
		userId: currentUser?.uid ?? '',
		photoURL: currentPhotoURL,
		userName: currentUserName,
		updateUserProfile,
	}

	return (
		<AuthContext.Provider value={value}>
			{!isLoading && children}
		</AuthContext.Provider>
	)
}
