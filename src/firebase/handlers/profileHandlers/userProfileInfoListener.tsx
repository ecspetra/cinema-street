import { onValue, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { IUser } from '../../../../interfaces'

export const userProfileInfoListener = (
	userId: string,
	onChange: (info: IUser) => void
) =>
	onValue(ref(database, `users/${userId}/info`), snapshot => {
		if (snapshot.exists()) onChange(snapshot.val())
	})
