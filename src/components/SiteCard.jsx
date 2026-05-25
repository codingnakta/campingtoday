export default function SiteCard({ image, title, description, price }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden flex flex-col">
      <img src={image} alt={title} className="w-full h-64 object-cover" />
      <div className="p-6 flex flex-col gap-3">
        <h2 className="font-maru font-bold text-xl text-text">{title}</h2>
        <p className="text-text-secondary text-[15px] leading-relaxed whitespace-pre-line">{description}</p>
        <hr className="border-dashed border-border my-1" />
        <p className="font-bold text-lg text-text">
          ₩ {price.toLocaleString()} ~ &nbsp;/&nbsp; 박
        </p>
      </div>
    </div>
  )
}
