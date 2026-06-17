import './globals.css'

export const metadata = {
  title: 'LeadLux SC - IA para Corretores',
  description: 'Detecte leads qualificados, crie conteúdo premium e automatize vendas com IA',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
