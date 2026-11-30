import { useEffect, useState } from 'react'
import { IReviewAuthorInfo } from '../../../../interfaces'
import { getUserProfileInfo } from '@/firebase/handlers/profileHandlers/getUserProfileInfo'

const useReplyCard = (authorId: string) => {
	const [isMounted, setIsMounted] = useState<boolean>(false)
	const [authorInfo, setAuthorInfo] = useState<IReviewAuthorInfo>({
		userId: '',
		photoURL: '',
		displayName: '',
	})

	useEffect(() => {
		getUserProfileInfo(authorId)
			.then(data => {
				// The author may have deleted their account
				if (!data?.info) return

				setAuthorInfo({
					userId: data.info.id,
					photoURL: data.info.photoURL,
					displayName: data.info.displayName,
				})
			})
			.catch(() => {})
			.finally(() => {
				setIsMounted(true)
			})
	}, [])
	return { isMounted, authorInfo }
}

export default useReplyCard
