export const FIELD_FRAME_CLASS_NAME =
	'rounded border border-white/20 hover:border-white focus-within:border-white duration-300'

export const FIELD_LABEL_CLASS_NAME = 'text-xs text-gray-500 font-semibold'

export const FIELD_FLOATING_LABEL_CLASS_NAME = `${FIELD_LABEL_CLASS_NAME} absolute top-2 left-3 pointer-events-none`

export const FIELD_TEXT_CLASS_NAME = 'text-[16px] md:text-base'

export const FIELD_ERROR_CLASS_NAME = '!border-rose-600'

export const getFieldLabel = (label: string, required?: boolean) =>
	required ? `${label} *` : label
