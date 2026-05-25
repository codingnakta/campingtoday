import { useState } from 'react'

const DAYS = ['일', '월', '화', '수', '목', '금', '토']

function parseLocal(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function toISO(d) {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function formatDate(str) {
  const d = parseLocal(str)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}.${m}.${day} (${DAYS[d.getDay()]})`
}

function dayDiff(a, b) {
  return Math.round((parseLocal(a) - parseLocal(b)) / 86400000)
}

function addDays(str, n) {
  const d = parseLocal(str)
  d.setDate(d.getDate() + n)
  return toISO(d)
}

function CalendarIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-secondary shrink-0">
      <rect x="3" y="4" width="18" height="18" rx="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-text-secondary shrink-0">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  )
}

function DateField({ label, value, onChange }) {
  return (
    <div className="flex-1 flex flex-col gap-1.5">
      <span className="text-sm text-text-secondary font-medium">{label}</span>
      <label className="flex items-center justify-between gap-2 bg-bg px-4 py-2.5 rounded-xl cursor-pointer w-full">
        <span className="text-text text-[15px] whitespace-nowrap">{formatDate(value)}</span>
        <input type="date" value={value} onChange={e => onChange(e.target.value)} className="sr-only" />
        <CalendarIcon />
      </label>
    </div>
  )
}

export default function ReservationBar() {
  const today = new Date()
  const todayISO = toISO(today)
  const [checkin, setCheckin] = useState(todayISO)
  const [checkout, setCheckout] = useState(addDays(todayISO, 1))
  const [nights, setNights] = useState(1)
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)

  const handleCheckinChange = (newCheckin) => {
    setCheckin(newCheckin)
    setCheckout(addDays(newCheckin, nights))
  }

  const handleCheckoutChange = (newCheckout) => {
    const diff = dayDiff(newCheckout, checkin)
    if (diff < 1) {
      setCheckout(addDays(checkin, 1))
      setNights(1)
    } else {
      setCheckout(newCheckout)
      setNights(diff)
    }
  }

  const handleNightsChange = (n) => {
    const val = parseInt(n)
    setNights(val)
    setCheckout(addDays(checkin, val))
  }

  const nightOptions = Array.from({ length: 14 }, (_, i) => i + 1)
  if (!nightOptions.includes(nights)) nightOptions.push(nights)

  return (
    <div id="reservation-bar" className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 bg-white rounded-2xl shadow-xl px-8 py-6 flex items-end gap-4 w-[860px]">
      <DateField label="체크인" value={checkin} onChange={handleCheckinChange} />
      <DateField label="체크 아웃" value={checkout} onChange={handleCheckoutChange} />

      <div className="flex-1 flex flex-col gap-1.5">
        <span className="text-sm text-text-secondary font-medium">박 수</span>
        <div className="relative">
          <select
            value={nights}
            onChange={e => handleNightsChange(e.target.value)}
            className="appearance-none bg-bg px-4 py-2.5 pr-8 rounded-xl text-text text-[15px] cursor-pointer w-full"
          >
            {nightOptions.sort((a, b) => a - b).map(n => (
              <option key={n} value={n}>{n}박</option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"><ChevronIcon /></span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-1.5">
        <span className="text-sm text-text-secondary font-medium">인원</span>
        <div className="relative">
          <select
            value={`${adults}-${children}`}
            onChange={e => {
              const [a, c] = e.target.value.split('-').map(Number)
              setAdults(a)
              setChildren(c)
            }}
            className="appearance-none bg-bg px-4 py-2.5 pr-8 rounded-xl text-text text-[15px] cursor-pointer w-full"
          >
            {[1,2,3,4,5,6].flatMap(a =>
              [0,1,2,3,4].map(c => (
                <option key={`${a}-${c}`} value={`${a}-${c}`}>성인 {a} · 아동 {c}</option>
              ))
            )}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"><ChevronIcon /></span>
        </div>
      </div>

      <button className="shrink-0 bg-primary hover:bg-primary-dark transition-colors text-white px-7 py-2.5 rounded-xl font-bold text-[17px]">
        검색
      </button>
    </div>
  )
}
