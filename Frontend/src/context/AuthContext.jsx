import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
    getCurrentUser,
    loginUser,
    logoutUser,
    registerUser,
} from "../services/authService.js";

const AuthContext = createContext(null);


export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    
    const refreshUser = useCallback(async () => {
        try {
            const response = await getCurrentUser();
            setUser(response.user ?? null);
            return response.user ?? null;
        } catch {
            setUser(null);
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        let active = true;
        getCurrentUser()
            .then((response) => {
                if (active) setUser(response.user ?? null);
            })
            .catch(() => {
                if (active) setUser(null);
            })
            .finally(() => {
                if (active) setIsLoading(false);
            });
        return () => {
            active = false;
        };
    }, []);

    const login = useCallback(async (credentials) => {
        const response = await loginUser(credentials);
        
        let account;
        try {
            account = await getCurrentUser();
        } catch {
            throw new Error(
                "You were logged in, but the session could not be saved. Open the site at http://localhost:5173 (not 127.0.0.1) and try again.",
            );
        }
        setUser(account.user ?? response.user ?? null);
        return response;
    }, []);

    const register = useCallback(async (details) => {
        return registerUser(details);
    }, []);

    const logout = useCallback(async () => {
        try {
            await logoutUser();
        } finally {
            setUser(null);
        }
    }, []);

    const value = useMemo(() => ({
        user,
        isLoading,
        login,
        register,
        logout,
        refreshUser,
    }), [user, isLoading, login, register, logout, refreshUser]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
}
