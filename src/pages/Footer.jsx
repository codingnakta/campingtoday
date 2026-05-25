import logo from '../assets/logo.svg'

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6.29 6.29l1.46-1.46a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <div className="w-12 h-12 rounded-xl flex items-center justify-center"
      style={{ background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)' }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="white" strokeWidth="2"/>
        <circle cx="12" cy="12" r="4" fill="none" stroke="white" strokeWidth="2"/>
        <circle cx="17.5" cy="6.5" r="1.5" fill="white"/>
      </svg>
    </div>
  )
}

function BlogIcon() {
  return (
    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#03C75A]">
      <span className="text-white font-bold text-sm tracking-tight">blog</span>
    </div>
  )
}

function KakaoIcon() {
  return (
    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#FEE500]">
      <svg width="26" height="24" viewBox="0 0 26 24" fill="none">
        <path d="M13 0C5.82 0 0 4.478 0 10c0 3.551 2.354 6.674 5.922 8.528L4.61 23.08a.5.5 0 0 0 .77.532L11.1 19.9c.626.064 1.26.1 1.9.1 7.18 0 13-4.478 13-10S20.18 0 13 0z" fill="#3C1E1E"/>
      </svg>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-primary-dark">
      <div className="mx-36 py-14 flex flex-col gap-10">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="logo" className="h-10 brightness-0 invert" />
          <span className="text-white font-maru font-bold text-2xl">캠핑 오늘</span>
        </div>

        {/* Columns */}
        <div className="flex gap-24">
          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white/50 text-xs font-bold tracking-[0.2em]">CONTACT</h3>
            <div className="flex flex-col gap-3 text-white/80 text-sm">
              <div className="flex items-center gap-3">
                <PhoneIcon />
                <span className="tracking-widest">010 - 4200 - 1088</span>
              </div>
              <div className="flex items-center gap-3">
                <MailIcon />
                <span>ilsantan@naver.com</span>
              </div>
              <p className="text-white/50 text-xs mt-1">응답 가능 시간 &nbsp;-&nbsp; 09：00 ~ 20：00</p>
            </div>
          </div>

          {/* Business Info */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white/50 text-xs font-bold tracking-[0.2em]">BUSINESS INFO</h3>
            <div className="flex flex-col gap-2 text-white/80 text-sm">
              <p>상호 : 법흥계곡 캠핑 오늘</p>
              <p>대표 : 윤광희</p>
              <p>주소 : 강원 영월군 무릉도원면 무릉법흥로 1088</p>
            </div>
          </div>

          {/* Follow */}
          <div className="flex flex-col gap-4 ml-auto">
            <h3 className="text-white/50 text-xs font-bold tracking-[0.2em]">FOLLOW</h3>
            <div className="flex gap-3">
              <InstagramIcon />
              <BlogIcon />
              <KakaoIcon />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-white/30 text-xs tracking-widest">© 2026 캠핑오늘. ALL RIGHTS RESERVED.</p>
        </div>

      </div>
    </footer>
  )
}
