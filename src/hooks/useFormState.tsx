import { useCallback, useState } from 'react'

type FormErrors<T extends string> = Partial<Record<T, string>>

const useFormState = <T extends string>(initialValues: Record<T, string>) => {
	const [values, setValues] = useState<Record<T, string>>(initialValues)
	const [errors, setErrors] = useState<FormErrors<T>>({})
	const [formError, setFormError] = useState<string>('')
	const [isLoading, setIsLoading] = useState<boolean>(false)

	const setValue = useCallback((field: T, value: string) => {
		setValues(prevValues => ({ ...prevValues, [field]: value }))
		setErrors(prevErrors => ({ ...prevErrors, [field]: '' }))
		setFormError('')
	}, [])

	const validate = (fieldErrors: FormErrors<T>) => {
		setErrors(fieldErrors)
		return Object.values(fieldErrors).every(error => !error)
	}

	const reset = () => {
		setValues(initialValues)
		setErrors({})
		setFormError('')
	}

	return {
		values,
		errors,
		formError,
		isLoading,
		setValue,
		validate,
		setFormError,
		setIsLoading,
		reset,
	}
}

export default useFormState
