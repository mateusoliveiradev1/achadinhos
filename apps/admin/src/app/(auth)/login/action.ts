'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { sign } from '@/lib/session'

export async function authenticate(formData: FormData) {
    const password = formData.get('password') as string
    const adminPassword = process.env.ADMIN_PASSWORD

    if (!adminPassword) {
        throw new Error('ADMIN_PASSWORD not set')
    }

    if (password === adminPassword) {
        const cookieStore = await cookies()
        const token = await sign({ role: 'admin', timestamp: Date.now() })

        cookieStore.set('achadou_admin_auth', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7, // 7 days
            path: '/',
        })
        redirect('/')
    }

    return { error: 'Senha incorreta.' }
}

export async function logout() {
    const cookieStore = await cookies()
    cookieStore.delete('achadou_admin_auth')
    redirect('/login')
}
