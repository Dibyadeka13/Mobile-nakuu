"use client"
import { useState } from "react"
import ObjectDetection from "@/components/object-detection"

export default function Home() {
  const [showPoster, setShowPoster] = useState(true)

  return (
    <main className="flex min-h-screen flex-col items-center p-8">

      {showPoster && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
          <div className="bg-green p-8 rounded-xl text-center max-w-md">
            <h2 className="text-2xl font-bold mb-4">
              ⚠️ Note :- SO HERE THE WEBCAM WILL DETECT IF YOU ARE USING MOBILE PHONE, 
              IF YES THEN LOL TO UUU
            </h2>
            <p className="mb-6">
              PADHAI TIME PE MOBILE USE NOT ALLOWED
            </p>
            <button
              onClick={() => setShowPoster(false)}
              className="px-6 py-2 bg-black text-white rounded-lg"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {!showPoster && (
        <>
          <h1 className="gradient-title font-extrabold text-3xl md:text-6xl lg:text-8xl tracking-tighter md:px-6 text-center">
            PADHAI TIME PE MBL NAIIII
          </h1>
          <ObjectDetection />
        </>
      )}

    </main>
  )
}
