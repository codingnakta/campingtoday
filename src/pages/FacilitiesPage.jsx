import { useState } from 'react'
import electricIcon   from '../assets/electric.svg'
import showerIcon     from '../assets/shower.svg'
import storeIcon      from '../assets/store.svg'
import sinkIcon       from '../assets/sink.svg'
import parkingIcon    from '../assets/parking.svg'
import trampolineIcon from '../assets/trampoline.svg'

const FACILITIES = [
  { id: 'electric',   label: '전기',   icon: electricIcon   },
  { id: 'shower',     label: '샤워실', icon: showerIcon     },
  { id: 'store',      label: '매점',   icon: storeIcon      },
  { id: 'sink',       label: '개수대', icon: sinkIcon       },
  { id: 'parking',    label: '주차',   icon: parkingIcon    },
  { id: 'trampoline', label: '방방이', icon: trampolineIcon },
]

export default function FacilitiesPage() {
  const [selected, setSelected] = useState(FACILITIES[0])

  return (
    <section id="facilities" className="h-[calc(100vh-5rem)] bg-bg-muted flex flex-col">
      <div className="mx-36 py-10 flex flex-col flex-1">
        <h1 className="font-maru font-bold text-5xl text-text mb-4">시설 안내</h1>
        <p className="text-text-secondary text-lg mb-10">편안한 캠핑을 위한 기본 시설을 모두 갖췄어요.</p>

        <div className="flex gap-10 mb-10 justify-between mx-10">
          {FACILITIES.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelected(f)}
              className="flex flex-col items-center gap-3 group"
            >
              <div className={`w-25 h-25 rounded-full flex items-center justify-center transition-colors
                ${selected.id === f.id ? 'bg-primary' : 'bg-primary/20 group-hover:bg-primary/40'}`}>
                <img src={f.icon} alt={f.label} className="w-13 h-13" />
              </div>
              <span className={`text-[15px] font-medium transition-colors
                ${selected.id === f.id ? 'text-primary font-bold' : 'text-text-secondary'}`}>
                {f.label}
              </span>
            </button>
          ))}
        </div>

        <div className="flex-1 w-full rounded-2xl bg-surface flex items-center justify-center">
          <span className="text-text-secondary text-2xl font-maru">{selected.label}</span>
        </div>
      </div>
    </section>
  )
}
