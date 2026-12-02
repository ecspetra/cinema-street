// TMDB gender codes
const GENDERS: Record<number, string> = {
	1: 'Female',
	2: 'Male',
	3: 'Non-binary',
}

export const getPersonGender = (gender: number) =>
	GENDERS[gender] ?? 'Not specified'
