import './globals.css'

export const metadata = {
  title: 'Guia da Mamãe Mirely 🌸',
  description: 'Um guia especial feito com todo amor do mundo para acompanhar cada etapa da sua maternidade, Mirely 💕',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#d96898" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌸</text></svg>" />
      </head>
      <body>{children}</body>
    </html>
  )
}
