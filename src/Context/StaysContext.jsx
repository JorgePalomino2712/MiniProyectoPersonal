import { createContext } from "react";
import useStays from "../Hooks/useStays";

export const StaysContext = createContext();

export function StaysProvider({ children }) {
    const value = useStays();
    return (
        <StaysContext.Provider value={value}>
            {children}
        </StaysContext.Provider>
    );
}
