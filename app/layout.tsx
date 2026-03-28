import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cerimônia Paraná — Música Sacra para Casamentos',
  description: 'Monte sua cerimônia de casamento com cânticos e leituras personalizadas no Paraná.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
