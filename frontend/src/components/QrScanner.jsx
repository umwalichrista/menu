import { Html5Qrcode } from 'html5-qrcode'
import { useEffect, useRef, useState } from 'react'

function QrScanner({ onScanSuccess }) {
  const scannerRef = useRef(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const scanner = new Html5Qrcode('qr-reader')
    scannerRef.current = scanner

    scanner
      .start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: 220 },
        (decodedText) => {
          onScanSuccess(decodedText)
        },
        () => {},
      )
      .catch((startError) => {
        setError(startError?.message || 'Unable to start camera scanner.')
      })

    return () => {
      if (scannerRef.current && scannerRef.current.isScanning) {
        scannerRef.current.stop().catch(() => {})
      }
    }
  }, [onScanSuccess])

  return (
    <div>
      <div id="qr-reader" className="overflow-hidden rounded-xl border border-white/20" />
      {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
      <p className="mt-3 text-xs text-zinc-400">
        Scan the restaurant QR to open the order page.
      </p>
    </div>
  )
}

export default QrScanner
