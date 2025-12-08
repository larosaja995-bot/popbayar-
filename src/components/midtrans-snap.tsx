'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    snap: any
  }
}

interface MidtransSnapProps {
  token: string
  onSuccess: (result: any) => void
  onPending: (result: any) => void
  onError: (result: any) => void
  onClose: () => void
}

export default function MidtransSnap({ token, onSuccess, onPending, onError, onClose }: MidtransSnapProps) {
  useEffect(() => {
    // Load Midtrans Snap script
    const script = document.createElement('script')
    script.src = 'https://app.sandbox.midtrans.com/snap/snap.js'
    script.setAttribute('data-client-key', process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY!)
    script.async = true
    
    script.onload = () => {
      // Snap is loaded, you can now use it
      if (window.snap) {
        window.snap.pay(token, {
          onSuccess,
          onPending,
          onError,
          onClose,
        })
      }
    }

    document.body.appendChild(script)

    return () => {
      // Clean up script when component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [token, onSuccess, onPending, onError, onClose])

  return null
}