import { motion } from 'framer-motion'

export default function AutomotiveCadViewport() {
  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#21152B] shadow-2xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        whileHover={{ scale: 1.02 }}
        className="relative h-full w-full"
      >
        <video
          src="/BYI%20home%20page.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
        {/* Subtle hover overlay for border glow effect */}
        <div className="absolute inset-0 border-2 border-transparent transition-colors duration-500 hover:border-acid-lime/30 rounded-2xl pointer-events-none" />
      </motion.div>
    </div>
  )
}
