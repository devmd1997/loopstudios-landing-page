'use client'

import { createContext, useState, ReactNode, Dispatch, SetStateAction } from "react"

// 1. Define the shape of the context's value with an interface.
interface SideBarContextType {
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
}

// 2. Create the context with a type and a default value.
// The default value is a placeholder for type safety; the real value is in the provider.
export const SideBarContext = createContext<SideBarContextType>({
    isOpen: false,
    setIsOpen: () => null,
});

const SideBarProvider = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <SideBarContext.Provider value={{isOpen, setIsOpen}}>
            {children}
        </SideBarContext.Provider>
    )
}

export default SideBarProvider;