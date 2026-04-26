import { AdminShell } from '../../components/admin-shell'
import { Toaster } from 'sonner'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <AdminShell>
                {children}
            </AdminShell>
            <Toaster
                theme="light"
                toastOptions={{
                    className: 'border-paper-deep bg-cream text-ink font-[family-name:var(--font-sans)] text-[13px]',
                    style: { borderRadius: '0' }
                }}
            />
        </>
    )
}
