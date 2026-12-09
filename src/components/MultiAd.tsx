'use client'

import { useEffect, useRef } from 'react'

interface MultiAdProps {
  slot?: string
  format?: string
  className?: string
}

const CLIENT_ID = 'ca-pub-6549371812887411'
const DEFAULT_SLOT = '1982393284'

export default function MultiAd({ slot, format = 'auto', className = '' }: MultiAdProps) {
  const adRef = useRef<HTMLDivElement>(null)
  const loaded = useRef(false)

  useEffect(() => {
    if (loaded.current) return
    loaded.current = true

    try {
      const script = document.createElement('script')
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT_ID}`
      script.async = true
      script.crossOrigin = 'anonymous'
      document.head.appendChild(script)

      script.onload = () => {
        try {
          ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({})
        } catch {}
      }
    } catch {}
  }, [])

  return (
    <div className={`my-6 text-center ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={CLIENT_ID}
        data-ad-slot={slot || DEFAULT_SLOT}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
