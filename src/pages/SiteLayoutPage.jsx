import site1 from '../assets/site1.jpg'
import SiteCard from '../components/SiteCard'

const SITES = [
  {
    image: site1,
    title: '계곡 한 가족 존',
    description: '100% 나무 그늘 아래, 계곡을 정면으로 바라보는 사이트.\n한 가족이 여유롭게 머물기 좋은 공간입니다',
    price: 60000,
  },
  {
    image: site1,
    title: '계곡 두 가족 존',
    description: '100% 나무 그늘 아래, 계곡을 정면으로 바라보는 사이트.\n두 가족이 여유롭게 머물기 좋은 공간입니다',
    price: 120000,
  },
]

export default function SiteLayoutPage() {
  return (
    <section id="site" className="min-h-[calc(100vh-5rem)] bg-bg-muted pt-10">
      <div className="mx-36 py-10">
        <h1 className="font-maru font-bold text-5xl text-text mb-8">사이트 소개</h1>
        <div className="grid grid-cols-2 gap-6">
          {SITES.map((site) => (
            <SiteCard key={site.title} {...site} />
          ))}
        </div>
      </div>
    </section>
  )
}
