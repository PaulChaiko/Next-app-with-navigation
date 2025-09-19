'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Счетчик: {count}</h2>
      <button 
        onClick={() => setCount(count + 1)}
        style={{ background: 'blue', color: 'white', padding: '0.5rem 1rem', border: 'none', borderRadius: '4px' }}
      >
        Увеличить
      </button>
    </div>
  )
}