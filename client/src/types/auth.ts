export interface registerUserData {
    name: string,
    email: string,
    password: string
}

export interface loginUserData {
    name: string,
    password: string
}

export interface registration {
    message: string,
    user: {
        name: string,
        email: string
    }
    accessToken: string
}

export interface login {
    message: string,
    user: {
        name: string,
        email: string
    },
    accessToken: string
}