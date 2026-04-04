import React, {createContext, PropsWithChildren, useContext, useEffect, useMemo, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {authLogin} from "@/api/auth";

export interface User {
    email: string
    firstName: string
    lastName: string
}

export interface AuthState {
    authToken: string | null
    user: User | null
}

export interface AuthContextActions {
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
}

export const initialState: AuthState = {
    authToken: null,
    user: null
}

export const AuthContext = createContext<AuthState & AuthContextActions>({
    ...initialState,
    login: async () => {},
    logout: async () => {}
})

interface Props {
    children: React.ReactNode
}

export const AuthProvider = ({children}: PropsWithChildren<Props>) =>{

    const [state, setState] = useState<AuthState>(initialState)

    const mergeState = (partial: Partial<AuthState>) => {
        setState(prevState => ({...prevState, ...partial}))
    }

    useEffect(() => {
        const loadToken = async () =>{
            const token = await AsyncStorage.getItem('auth_token')
            const userJson = await AsyncStorage.getItem('user_data')
            mergeState({authToken: token, user: userJson ? JSON.parse(userJson) : null})
        }

        loadToken()
    },[])

    const login = async (username: string, password: string) => {
        try {
            const data = await  authLogin(username, password)
            if (data && data.accessToken) {
                const userData: User = {
                    email: data.email,
                    firstName: data.firstName,
                    lastName: data.lastName
                } as User
                await AsyncStorage.setItem('auth_token', data.accessToken)
                await AsyncStorage.setItem('user_data', JSON.stringify(userData))
                mergeState({authToken: data.accessToken, user: userData})
            }
        } catch (e) {
            console.log(e)
            mergeState({authToken: null})
        }
    }

    const logout = async () => {
        try {
            await AsyncStorage.removeItem("auth_token")
            await AsyncStorage.removeItem("user_data")
            mergeState({authToken: null, user: null})
        } catch (e) {
            console.log(e)
            mergeState({authToken: null, user: null})
        }
    }

    const value = useMemo(() => ({
        ...state,
        login,
        logout
    }), [state])

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)