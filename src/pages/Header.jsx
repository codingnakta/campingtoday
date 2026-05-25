import logo from '../assets/logo.svg'

const HEADER_HEIGHT = 80

function easeInOutQuart(t) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2
}

function scrollTo(targetId) {
  const target = document.getElementById(targetId)
  if (!target) return

  const start = window.scrollY
  const end = target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT
  const duration = 1000
  const startTime = performance.now()

  function animate(now) {
    const progress = Math.min((now - startTime) / duration, 1)
    window.scrollTo(0, start + (end - start) * easeInOutQuart(progress))
    if (progress < 1) requestAnimationFrame(animate)
  }

  requestAnimationFrame(animate)
}

function NavLink({ href, children }) {
  return (
    <li>
      <a
        href={`#${href}`}
        onClick={(e) => { e.preventDefault(); scrollTo(href) }}
      >
        {children}
      </a>
    </li>
  )
}

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-20 z-[1001] bg-bg flex items-center justify-between shadow-[0_4px_12px_0_rgba(0,0,0,0.08)]">
      <div
        className='h-full p-4 flex gap-4 items-center cursor-pointer'
        onClick={() => scrollTo('hero')}
      >
        <img src={logo} alt="logo" className='h-full'/>
        <p className='text-primary text-4xl font-maru font-bold ml-2 mt-1'>캠핑 오늘</p>
      </div>
      <div className='flex items-center'>
        <ul className='flex gap-8 text-xl mr-8 font-medium'>
          <NavLink href="about">소개</NavLink>
          <NavLink href="site">사이트</NavLink>
          <NavLink href="site-map">배치도</NavLink>
          <NavLink href="facilities">시설 안내</NavLink>
          <NavLink href="directions">오시는 길</NavLink>
        </ul>
        <button className='py-2 bg-primary rounded font-medium rounded-20 text-white px-4 text-xl mr-4'>
          예약하기
        </button>
      </div>
    </header>
  )
}
