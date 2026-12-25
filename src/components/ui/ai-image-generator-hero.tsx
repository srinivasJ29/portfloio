import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { cn } from "../../lib/utils"

interface ImageCard {
  id: string
  src: string
  alt: string
  tag?: string
  rotation: number
}

interface ImageCarouselHeroProps {
  title: string
  description: string
  ctaText: string
  onCtaClick?: () => void
  images: ImageCard[]
  features?: Array<{
    title: string
    description: string
    index?: string
  }>
}

export function ImageCarouselHero({
  title,
  description,
  ctaText,
  onCtaClick,
  images,
  features = [],
}: ImageCarouselHeroProps) {
  return (
    <div className="relative w-full py-28 bg-[#06070A] overflow-hidden border-t border-white/[0.06]">
      <div className="absolute inset-0 architectural-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full bg-[#8B5CF6]/[0.08] blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 flex flex-col items-center">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="eyebrow-label text-[#A78BFA] mb-4">— Engineering Focus</p>
          <h2 className="hero-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] mb-5">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed mb-8">
            {description}
          </p>
          <button
            onClick={onCtaClick}
            className={cn(
              "inline-flex items-center gap-2.5 px-7 py-3 rounded-full",
              "bg-[#F4F5F7] text-[#06070A] font-semibold text-xs font-mono uppercase tracking-[0.16em]",
              "hover:bg-white hover:scale-[1.02] transition-all duration-200 cursor-pointer group"
            )}
          >
            {ctaText}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Fanned Editorial Preview Deck */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full mb-14">
          {images.map((image, idx) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={onCtaClick}
              className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden cursor-pointer flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#0B0D14] overflow-hidden relative border-b border-white/[0.06]">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
              </div>
              <div className="px-4 py-3.5 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#F4F5F7] truncate">{image.alt}</span>
                {image.tag && (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A78BFA] shrink-0">
                    {image.tag}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Capabilities Row */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col gap-3"
            >
              <span className="font-mono text-xs text-[#F59E0B] font-semibold">
                {feature.index || `0${index + 1}`}
              </span>
              <h3 className="text-lg font-semibold text-[#F4F5F7] tracking-tight">
                {feature.title}
              </h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
