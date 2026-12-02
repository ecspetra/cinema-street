import { createContext } from 'react'

// Lets dropdown items close the menu they belong to
export const DropdownContext = createContext<() => void>(() => {})
