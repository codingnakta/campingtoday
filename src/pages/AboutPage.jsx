import img from '../assets/introducecampingtoday.jpg'

export default function AboutPage() {
  return (
    <section id="about" className="min-h-[calc(100vh-5rem)] bg-bg flex items-center justify-center">
      <div className="h-full w-full mx-36  p-4 flex gap-4">
        <div className='flex flex-col gap-1'>
          <h1 className="text-text font-maru font-bold text-5xl py-3">캠핑오늘 소개</h1>
        <pre className="ml-1 font-maru font-medium text-lg mt-2">계곡과 솔숲으로 둘러싸인, 영월 법흥계곡의 작은 캠핑장</pre>
        <p className="mt-4 ml-1 text-md ">캠핑오늘은 영월 무릉도원면 법흥계곡에 자리한 캠핑장입니다. 1급수에서만 사는 옆새우와 열목어가 노니는 맑은 계곡과, 그늘을 드리워주는 소나무 숲이 어우러진 자연 그대로의 환경을 자랑합니다.</p>
        <p className="mt-4 ml-1 text-md">솔숲 아래 자리한 10개의 파쇄석 사이트에서 계곡 물소리와 솔향기 가득한 하룻밤을 보내실 수 있습니다. 봄·여름·가을, 사계절 중 가장 푸른 계절에만 문을 엽니다.</p>
        </div>
        <div>
          <img src={img} alt="" />
        </div>
      </div>
    </section>
  )
}
