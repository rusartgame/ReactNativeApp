
const BASE_URL = 'https://dummyjson.com';


export interface AuthLoginResponse {
    success: boolean
    message?: string
    accessToken?: string
    id?: number;
    email?: string;
    firstName?: string;
    lastName?: string;
}

export const authLogin = async (username: string, password: string) : Promise<AuthLoginResponse> => {
    const response = await fetch(BASE_URL+"/auth/login", {
        method: 'POST',
        headers: {
            "Content-Type": 'application/json'
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    })

    let data = await response.json()
    console.log(data)

    return data
}