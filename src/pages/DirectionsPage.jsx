import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  iconRetinaUrl: new URL('leaflet/dist/images/marker-icon-2x.png', import.meta.url).href,
  shadowUrl: new URL('leaflet/dist/images/marker-shadow.png', import.meta.url).href,
})

const CAMP_POS = [37.2009, 128.4312]

const INFO = {
  address: {
    road: '강원 영월군 무릉도원면 무릉법흥로 1088 캠핑오늘',
    lot:  '강원 영월군 무릉도원면 법흥리 115-3',
  },
  phone: '010-4200-1088',
  nearby: [
    { name: '법흥사',          time: '차로 10분' },
    { name: '호야지리박물관',  time: '차로 15분' },
    { name: '요선암',          time: '차로 15분' },
    { name: '뮤지엄산(Y파크)', time: '차로 20분' },
  ],
}

export default function DirectionsPage() {
  return (
    <section id="directions" className="h-[calc(100vh-5rem)] bg-bg flex flex-col">
      <div className="mx-36 py-10 flex flex-col flex-1 min-h-0">
        <h1 className="font-maru font-bold text-5xl text-text mb-8">오시는 길</h1>

        <div className="flex gap-8 flex-1 min-h-0">
          {/* Map */}
          <div className="flex-1 min-h-0 rounded-2xl overflow-hidden">
            <MapContainer
              center={CAMP_POS}
              zoom={14}
              style={{ width: '100%', height: '100%' }}
              scrollWheelZoom={false}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={CAMP_POS}>
                <Popup>
                  <strong style={{ color: '#3F5A46' }}>캠핑오늘</strong><br />
                  법흥계곡캠핑오늘
                </Popup>
              </Marker>
            </MapContainer>
          </div>

          {/* Info Panel */}
          <div className="w-[360px] rounded-2xl border border-border bg-surface p-8 flex flex-col gap-6 self-start">
            <div>
              <h2 className="font-bold text-lg text-text mb-3">주소</h2>
              <p className="text-text-secondary text-sm leading-7">
                (도로명) {INFO.address.road}
              </p>
              <p className="text-text-secondary text-sm leading-7">
                (지번) {INFO.address.lot}
              </p>
            </div>

            <div className="border-t border-dashed border-border" />

            <div>
              <h2 className="font-bold text-lg text-text mb-3">전화번호</h2>
              <p className="text-text-secondary tracking-widest text-sm">{INFO.phone}</p>
            </div>

            <div className="border-t border-dashed border-border" />

            <div>
              <h2 className="font-bold text-lg text-text mb-4">주변 관광지</h2>
              <ul className="flex flex-col gap-3">
                {INFO.nearby.map((spot) => (
                  <li key={spot.name} className="flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="font-medium text-text">{spot.name}</span>
                    <span className="text-border-strong mx-1">-</span>
                    <span className="text-text-secondary">{spot.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
