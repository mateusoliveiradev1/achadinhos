'use client'

import { useState } from 'react'
import { authenticate } from './action'
import { Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react'

export default function LoginPage() {
    const [error, setError] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    async function handleSubmit(formData: FormData) {
        setIsLoading(true)
        setError(null)

        try {
            const result = await authenticate(formData)
            if (result?.error) {
                setError(result.error)
            }
        } catch {
            // redirect() throws — that's expected
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main className="min-h-screen flex items-center justify-center relative overflow-hidden"
            style={{ background: '#0a0a0b' }}>

            {/* Ambient light effects */}
            <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[160px] opacity-[0.07]"
                style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }} />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-[130px] opacity-[0.05]"
                style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }} />

            {/* Subtle grid pattern */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
                    backgroundSize: '64px 64px'
                }} />

            <div className="relative z-10 w-full max-w-md mx-4">
                {/* Card */}
                <div className="rounded-2xl border p-8 sm:p-10 backdrop-blur-xl"
                    style={{
                        background: 'rgba(22, 22, 24, 0.8)',
                        borderColor: 'rgba(255,255,255,0.06)',
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03) inset'
                    }}>

                    {/* Logo */}
                    <div className="flex flex-col items-center mb-10">
                        <div className="h-14 w-14 rounded-2xl flex items-center justify-center mb-5 relative"
                            style={{
                                background: '#f59e0b',
                                boxShadow: '0 0 30px rgba(245,158,11,0.4), 0 0 60px rgba(245,158,11,0.15)'
                            }}>
                            <span className="text-2xl font-black" style={{ color: '#000', fontFamily: 'Outfit, system-ui, sans-serif' }}>V</span>
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight" style={{ color: '#f4f4f5', fontFamily: 'Outfit, system-ui, sans-serif' }}>
                            Painel do Curador
                        </h1>
                        <p className="mt-2 text-sm text-center leading-relaxed" style={{ color: '#71717a' }}>
                            Acesso restrito à moderação de produtos Achadou.
                        </p>
                    </div>

                    <form action={handleSubmit} className="space-y-5">
                        {/* Password input */}
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#3f3f46' }}>
                                <Lock className="w-4 h-4" />
                            </div>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Senha mestra"
                                className="w-full h-13 pl-11 pr-12 rounded-xl text-sm tracking-wider transition-all duration-200"
                                style={{
                                    background: '#1e1e22',
                                    border: '1px solid rgba(255,255,255,0.06)',
                                    color: '#f4f4f5',
                                    outline: 'none',
                                    fontFamily: 'JetBrains Mono, monospace',
                                }}
                                onFocus={(e) => e.target.style.borderColor = 'rgba(245,158,11,0.4)'}
                                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.06)'}
                                required
                                autoFocus
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
                                style={{ color: '#3f3f46' }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = '#a1a1aa')}
                                onMouseLeave={(e) => (e.currentTarget.style.color = '#3f3f46')}
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>

                        {/* Error message */}
                        {error && (
                            <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm"
                                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444' }}>
                                <ShieldCheck className="w-4 h-4 shrink-0" />
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-13 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{
                                background: isLoading ? '#92400e' : '#f59e0b',
                                color: '#000',
                                boxShadow: isLoading ? 'none' : '0 0 20px rgba(245,158,11,0.25)',
                            }}
                            onMouseEnter={(e) => { if (!isLoading) e.currentTarget.style.boxShadow = '0 0 30px rgba(245,158,11,0.4)' }}
                            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 0 20px rgba(245,158,11,0.25)' }}
                        >
                            {isLoading ? 'Autenticando...' : 'Acessar Painel'}
                        </button>
                    </form>

                    {/* Security badge */}
                    <div className="mt-8 flex items-center justify-center gap-2" style={{ color: '#3f3f46' }}>
                        <Lock className="w-3 h-3" />
                        <span className="text-[11px] tracking-wider uppercase" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                            Sessão protegida · 7 dias
                        </span>
                    </div>
                </div>

                {/* Back link */}
                <div className="mt-6 text-center">
                    <a href="/"
                        className="text-xs transition-colors"
                        style={{ color: '#71717a' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#f59e0b')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = '#71717a')}
                    >
                        &larr; Voltar para a loja
                    </a>
                </div>
            </div>
        </main>
    )
}
