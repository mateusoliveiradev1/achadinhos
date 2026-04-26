import { SignJWT, jwtVerify, type JWTPayload } from 'jose'

const authSecret = process.env.AUTH_SECRET

if (!authSecret) {
    throw new Error('AUTH_SECRET not set')
}

const secret = new TextEncoder().encode(authSecret)

export async function sign(payload: JWTPayload) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(secret)
}

export async function verify(token: string) {
    try {
        const { payload } = await jwtVerify(token, secret)
        return payload
    } catch (error) {
        return null
    }
}
