import Navigation from '../components/Navigation'
import './globals.css'

export const metadata = {
  title: 'Приложение с нивагацией'
  
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Navigation />
        <div className="container">
          {children}
        </div>
      </body>
    </html>
  )
}