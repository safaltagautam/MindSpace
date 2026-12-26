import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.js";

// Gives any component the logged in user plus login, register and logout.
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
}
