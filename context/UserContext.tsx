import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';

interface UserContextType {
    user: User | null;
    isLoading: boolean;
    login: (userData: User) => void;
    logout: () => void;
    updateUser: (updates: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check localStorage for persisted user session
        const storedUser = localStorage.getItem('47auto_user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error('Failed to parse stored user', error);
                localStorage.removeItem('47auto_user');
            }
        }
        setIsLoading(false);
    }, []);

    const login = (userData: User) => {
        console.log('UserContext: Logging in user:', userData);
        try {
            setUser(userData);
            localStorage.setItem('47auto_user', JSON.stringify(userData));
        } catch (err) {
            console.error('UserContext: Login failed', err);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('47auto_user');
        // Force reload to clear any other state if needed, or just let router handle it
        window.location.href = '/';
    };

    const updateUser = (updates: Partial<User>) => {
        setUser(prev => {
            if (!prev) return null;
            const newUser = { ...prev, ...updates };
            localStorage.setItem('47auto_user', JSON.stringify(newUser));
            return newUser;
        });
    };

    return (
        <UserContext.Provider value={{ user, isLoading, login, logout, updateUser }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
