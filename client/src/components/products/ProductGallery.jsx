import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'

export function ProductGallery({ images = [], name }) {
  const [active, setActive] = useState(0)
  const gallery = images?.length ? images : ['']

  return (
    <div className="space-y-4">
      <div className="image-reveal relative aspect-[3/4] overflow-hidden bg-surface">
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={gallery[active]}
            alt={name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>
      {gallery.length > 1 && (
        <div className="grid grid-cols-4 gap-2 md:grid-cols-5">
          {gallery.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                'image-reveal relative aspect-square overflow-hidden bg-surface transition-opacity',
                active === i ? 'ring-1 ring-foreground' : 'opacity-50 hover:opacity-80'
              )}
            >
              <img
                src={img}
                alt=""
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
