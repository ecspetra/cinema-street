import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/firebase/config'

export const signIn = async (email: string, password: string) => {
	await signInWithEmailAndPassword(auth, email, password)
}
