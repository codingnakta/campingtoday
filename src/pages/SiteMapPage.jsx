import { useState } from 'react'
import sitemap from '../assets/sitemap.svg'

export default function SiteMapPage() {
  const [open, setOpen] = useState(false)

  return (
    <section id="site-map" className="min-h-[calc(100vh-5rem)] bg-bg flex">
      <div className='mx-36 w-full h-full py-10'>
        <h1 className="text-text font-maru font-bold text-5xl py-3">캠핑장 배치도</h1>
        <pre className="ml-1 font-maru font-medium text-lg my-4">사이트 위치를 미리 확인하고 원하는 자리를 골라보세요</pre>
        <div className='flex items-center justify-center'>
          <img
            src={sitemap}
            alt="캠핑장 배치도"
            className='max-w-full max-h-[calc(100vh-20rem)] object-contain cursor-zoom-in'
            onClick={() => setOpen(true)}
          />
        </div>
      </div>

      {open && (
        <div
          className='fixed inset-0 z-50 bg-black/70 flex items-center justify-center'
          onClick={() => setOpen(false)}
        >
          <div
            className='relative bg-bg rounded-xl p-6 flex items-center justify-center'
            style={{ maxWidth: '90vw', maxHeight: '90vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className='absolute -top-4 -right-4 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg text-text hover:bg-bg transition-colors z-10'
            >
              ✕
            </button>
            <img
              src={sitemap}
              alt="캠핑장 배치도"
              className='object-contain rounded-xl'
              style={{ maxWidth: 'calc(90vw - 3rem)', maxHeight: 'calc(90vh - 3rem)' }}
            />
          </div>
        </div>
      )}
    </section>
  )
}
