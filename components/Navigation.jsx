'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav style={{ background: 'blue', color: 'white', padding: '1rem' }}>
      <ul style={{ display: 'flex', gap: '1.5rem', listStyle: 'none', margin: 0, padding: 0 }}>
        <li>
          <Link 
            href="/" 
            style={{ fontWeight: pathname === '/' ? 'bold' : 'normal' }}
          >
            Главная
          </Link>
        </li>
        <li>
          <Link 
            href="/about" 
            style={{ fontWeight: pathname === '/about' ? 'bold' : 'normal' }}
          >
            О нас
          </Link>
        </li>
        <li>
          <Link 
            href="/contact" 
            style={{ fontWeight: pathname === '/contact' ? 'bold' : 'normal' }}
          >
            Контакты
          </Link>
        </li>
        <li>
          <Link 
            href="/counter" 
            style={{ fontWeight: pathname === '/counter' ? 'bold' : 'normal' }}
          >
            Счетчик
          </Link>
        </li>
        <li>
          <Link 
            href="/todo" 
            style={{ fontWeight: pathname === '/todo' ? 'bold' : 'normal' }}
          >
            Список дел
          </Link>
        </li>
      </ul>
    </nav>
  )
}