import mainimg from '../assets/campingtodaymain.jpg'
import ReservationBar from '../components/ReservationBar'

export default function HeroPage() {
  return (
    <section id="hero" className="relative h-[calc(100vh-5rem)] bg-bg flex items-center justify-center">
      <img src={mainimg} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <ReservationBar />
      <div className="relative z-10 bg-black/50 rounded-2xl px-16 py-12 flex flex-col items-center gap-4 shadow-[0_0_5px_5px_rgba(255,255,255,0.3)]">
        <h1 className="text-white font-maru font-bold text-5xl">오늘 떠나는</h1>
        <h1 className="text-white font-maru font-bold text-5xl">가장 깊은 쉼</h1>
        <p className="text-white/80 text-xl mt-3">영월 법흥계곡 속의 하루를 시작하세요</p>
        <button
          className="mt-4 bg-bg text-primary px-8 py-3 rounded-xl text-xl font-bold"
          onClick={() => document.getElementById('reservation-bar')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
        >
          예약하기
        </button>
      </div>
    </section>
  )
}
